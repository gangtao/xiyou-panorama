PL.forEach((d,i)=>{const P=mkPlace(i);if(sky(P.y))cloudPad(P,P.R);if(BUILD[P.name])BUILD[P.name](P);else{stele(P.s,0,0,P.name);}bake(P.s);});
