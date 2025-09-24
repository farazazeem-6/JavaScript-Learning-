// WHAT IS 'use strict' AND WHY IS IT USED?

// 'use strict' is written at the top of our JavaScript code to enable strict mode.
// The main purpose of strict mode is to make JavaScript code safer by catching common mistakes and preventing the use of bad practices.

// In normal mode, if we make mistakes like using a variable without declaring it (without let, var, or const), JavaScript will not show an error — it will automatically create a global variable. But this is a bad practice and can cause bugs.

// When we use 'use strict', JavaScript will throw an error if we make such mistakes. 
// However, missing semicolons will not cause an error because JavaScript automatically adds them (even in strict mode).

// Example:

// ❌ Example Without 'use strict'

x = 20
console.log(x)



// In normal mode, this will work fine (x becomes a global variable), even though it's bad practice.
// In strict mode, this will throw an error: "x is not defined" because we didn't declare x properly using let, var, or const.


// ✅ Example With 'use strict'

'use strict';
x = 20;  // ❌ Error: x is not defined
console.log(x);



// ✅ Simple Rule to Remember:
// 'use strict' = Stops dangerous mistakes (like undeclared variables), but it's OK with missing semicolons because JavaScript auto-inserts them.

