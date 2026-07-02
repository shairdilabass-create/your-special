
const output = document.getElementById("output");

const lines = [
"$ sudo ./birthday.sh",
"",
"[✓] Booting BirthdayOS v18...",
"[✓] Loading memories...",
"[✓] Connecting to heart...",
"[✓] Checking age...",
"Age Updated : 18 ✔",
"",
"Scanning Happiness...",
"████████████████ 100%",
"",
"Searching for Bugs...",
"No Bugs Found ✔",
"",
"Loading Surprise...",
"",
"Press ENTER to Continue..."
];

let i = 0;

function typeLine(){

    if(i < lines.length){

        output.textContent += lines[i] + "\n";

        i++;

        setTimeout(typeLine,500);

    }

}

typeLine();

document.addEventListener("keydown",function(e){

if(e.key==="Enter"){

output.textContent += `

Decrypting Message...

████░░░░░░░░ 25%
████████░░░ 50%
████████████ 75%
████████████████ 100%

ACCESS GRANTED ❤️

━━━━━━━━━━━━━━━━━━━━━━━━━━

Happy 18th Birthday!

System Update Complete ✔

Version : 18.0

New Features Installed

✔ Unlimited Happiness
✔ Infinite Smiles
✔ More Adventures
✔ More Success
✔ Endless Dreams

System Scan...

Dreams............... Loaded ✔
Kindness............. Loaded ✔
Intelligence......... Loaded ✔
Beautiful Smile...... Detected ✔
Future Success....... Predicting ✔

Developer Note

Thank you for being such an amazing person.

May your code always compile.
May your bugs always be easy to fix.
May your dreams always come true.

Keep Coding.
Keep Smiling.
Keep Shining.

Happy Birthday 🎂❤️

━━━━━━━━━━━━━━━━━━━━━━━━━━

`;
}

});