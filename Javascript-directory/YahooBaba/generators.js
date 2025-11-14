// Generators

/*

          function *test(){
 Pause <-----  yield "first";
          yield "Second";
           yield "Third";
                }

    let g = test();
    g.next(); ----------> First 
    g.next();
    g.next();

    */

    function generateit(){
      console.log("First Message");
      console.log("Second Message");
    }

    generateit()