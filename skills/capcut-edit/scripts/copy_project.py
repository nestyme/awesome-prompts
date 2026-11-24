"""Copy a CapCut project under a new name and register it (the original is never written).
   python3 copy_project.py "<source>" "<new name>" """
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from capcut import Draft
d = Draft.copy(sys.argv[1], sys.argv[2])
print('copied ->', d.dir)
