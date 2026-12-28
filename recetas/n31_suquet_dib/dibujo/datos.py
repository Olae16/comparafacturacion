"""data.json sin gastar voz: llama al build de siempre con --preview y sin navegador"""
import sys, os
sys.dont_write_bytecode = True
A = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(A, '../../plantilla'))
import build
build.sh = lambda *a, **k: None
sys.argv = ['build.py', os.path.join(A, '..'), '--preview']; build.main()
