f=require('fs');f.writeFileSync('/output/'+(n=f.globSync('/input/*')[0]).slice(7,-2)+'out',`${f.readFileSync(n)}`.replace(/.*\n/,'').replace(/(.)\1*/g,m=>m.length+m[0]))
