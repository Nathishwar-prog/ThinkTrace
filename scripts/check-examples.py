"""Execute only reviewed repository fixtures, never user-supplied programs."""
from pathlib import Path
import subprocess, tempfile, shutil, sys
root=Path(__file__).resolve().parents[1]
missing=[x for x in ['python3','node','g++','java'] if not shutil.which(x)]
if missing: sys.exit('Unverified runtimes: '+', '.join(missing))
count=0
with tempfile.TemporaryDirectory(prefix='thinktrace-examples-') as tmp:
 for folder in sorted((root/'content/examples').iterdir()):
  if not folder.is_dir():continue
  expected=(folder/'expected.txt').read_text().strip()
  commands=[['python3',str(folder/'main.py')],['node',str(folder/'main.js')]]
  subprocess.run(['g++','-std=c++17','-Wall','-Wextra','-Werror',str(folder/'main.cpp'),'-o',tmp+'/example'],check=True,capture_output=True,timeout=30)
  commands.append([tmp+'/example'])
  commands.append(['java',str(folder/'main.java')])
  for command in commands:
   result=subprocess.run(command,check=True,capture_output=True,text=True,timeout=10)
   if result.stdout.strip()!=expected:sys.exit(f'Output mismatch in {folder.name}: {command[0]}')
   count+=1
print(f'{count} repository-authored programs passed across Java, Python, C++ and JavaScript.')
