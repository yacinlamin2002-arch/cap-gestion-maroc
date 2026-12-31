"""Generate fictional Excel files, run the JS application in separate Node processes."""
import csv, datetime, os, subprocess, tempfile
from pathlib import Path
import openpyxl, xlsxwriter
from openpyxl.utils.datetime import CALENDAR_MAC_1904
root=Path(__file__).resolve().parents[1]
def rows(name):
    with (root/'examples'/name).open(encoding='utf-8-sig') as f:
        return list(csv.reader(f,delimiter=';'))
def make(dest):
    for name,source,first in [('budget','budget.csv',1),('journal','journal.csv',4),('balance','balance-equilibree.csv',2)]:
        data=rows(source)
        for row in data[1:]:
            row[first:]=[float(v or 0) for v in row[first:]]
            if name=='journal':row[0]=datetime.datetime.fromisoformat(row[0])
        if name=='budget':data[1][1]=25000.25
        book=openpyxl.Workbook()
        for row in data:book.active.append(row)
        book.save(dest/(name+'.xlsx'))
        if name=='journal':
            book.epoch=CALENDAR_MAC_1904
            book.save(dest/'mac.xlsx')
        if name=='budget':
            book.active['B2']='=1+1'
            book.save(dest/'formula.xlsx')
            with xlsxwriter.Workbook(str(dest/'shared.xlsx')) as wb:
                sheet=wb.add_worksheet()
                for i,row in enumerate(data):sheet.write_row(i,0,row)
    for p in sorted(dest.glob('*.xlsx')):
        w=openpyxl.load_workbook(p)
        assert w.active.max_row>=2
        if p.stem in ('journal','mac'):assert w.active['A2'].value.date()==datetime.date(2026,1,2)
        if p.stem in ('budget','shared'):assert w.active['B2'].value==25000.25
        if p.stem=='balance':assert w.active['C2'].value==9300
        w.close()
        print('XLSX lu par openpyxl :',p.name,flush=True)
if __name__=='__main__':
    import sys
    print('Python',sys.version.split()[0],'openpyxl',openpyxl.__version__,'XlsxWriter',xlsxwriter.__version__,flush=True)
    with tempfile.TemporaryDirectory() as tmp:
        dest=Path(tmp)
        make(dest)
        for phase in ['import','modified','restored']:
            subprocess.run(['node','--localstorage-file='+str(dest/'isolated.db'),str(root/'tests/integration.mjs'),tmp,phase],
                           cwd=root,env={**os.environ,'CG_PYTHON':sys.executable},check=True)
