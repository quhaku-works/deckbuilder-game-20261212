export const FOE_LIBRARY_24 = [
 ['Gloomcurl',26,266,'H12 S8 P3 H10'],['Skerry Maw',22,182,'S5 H8 H7'],['Hushfin',21,324,'W2 H9 S4'],['Mirecoil',25,146,'P2 H6 H9'],
 ['Cinder Gill',18,12,'H7 H6 W1'],['Bristle',29,202,'S9 P2 H12'],['Pale Lure',23,281,'H9 R4 H5'],['Goldjaw',19,36,'W1 H10 H6'],
 ['Cragling',31,158,'H10 S7 H8'],['Hollow Ink',21,245,'C0 H6 S5 H8'],['Dusk Ray',24,302,'P3 H8 S5'],['Mud Choir',24,88,'R5 W1 H10'],
 ['Mourning Gill',28,224,'H8 W2 H9 P1'],['Shellwyrm',32,35,'S12 H13 R4'],['Violet Skulk',26,279,'W1 H12 P3 H6'],['Bitter Foam',22,169,'H7 C0 H8 P1'],
 ['Blackwake',34,207,'H11 H9 S8 P3'],['Ash Lamprey',29,355,'H8 R7 P3 H9'],['Widow Reef',36,314,'W2 S6 H14'],['Pearl Husk',40,190,'S12 P4 H12 H7'],
 ['Ebb Regent',46,259,'H13 W1 H11 R8'],['Rust Monarch',49,16,'P4 H12 C0 S9 H9'],['Brine Oracle',44,139,'W2 H10 H12 R6 P3'],
 ['The Last Current',114,344,'H14 S12 W2 H15 C0','P4 H17 H13 W1 H16']
].map(([name,hp,hue,pattern,phase],id)=>({name:name.toUpperCase(),hp,hue,id,pattern:pattern.split(' '),phase:phase?.split(' ')}))
