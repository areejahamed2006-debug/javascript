//what is hoisting;
JavaScript code execute ஆகும்போது, 
variable மற்றும் function declarations-ஐ execution context உருவாக்கும் 
நேரத்தில் முன்கூட்டியே அறிந்துகொள்ளும் ஒரு JavaScript behavior தான் Hoisting

//what is the Temporal Dead Zone;
let மற்றும் const variables declare செய்யப்படும் இடத்திலிருந்து 
அவை initialize செய்யப்படும் வரையிலான காலப்பகுதிதான் Temporal Dead Zone (TDZ)

//how var hoisting works; 
var பயன்படுத்தி declare செய்யும் variables hoisting செய்யப்படும்போது, 
அவை ஆரம்பத்தில் undefined value-உடன் initialize செய்யப்படும்

//how let hoisting works;
let variables-ம் hoisting ஆகும். ஆனால் அவை declaration-க்கு முன்பு access செய்ய முடியாது 

//how const hoisting works
const variables-ம் let மாதிரியே hoisting ஆகும்.
ஆனால் const பயன்படுத்தும்போது declaration செய்யும் நேரத்திலேயே value assign செய்ய வேண்டும்