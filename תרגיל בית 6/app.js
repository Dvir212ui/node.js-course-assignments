//דביר אוחנה, ליאן דיאבאת
//הקובץ קורא שלושה קבצי טקסט אחרים ומעתיק את התוכן שלהם לקובץ טקסט לפי מספר איטרציות לפי שורות

const fs = require('fs');
const path = require('path');
//קריאת התוכן מתוך שלושת קבצי הטקסט והפיכתם למערכים  בעזרת ספליט
const lines1 = fs.readFileSync(path.join(__dirname, 'txtFiles', '1.txt'), 'utf-8').split(/\r?\n/);
const lines2 = fs.readFileSync(path.join(__dirname, 'txtFiles', '2.txt'), 'utf-8').split(/\r?\n/);
const lines3 = fs.readFileSync(path.join(__dirname, 'txtFiles', '3.txt'), 'utf-8').split(/\r?\n/);

const result = [];//מערך חדש שבו נשמור את התוצאה הסופית
let i = 1;//משתנה עזר לצורך העתקת שורות לפי מספר איטרציות
while (lines1.length > 0 || lines2.length > 0 || lines3.length > 0)
{//שימוש בפונקציה ספלייס תסייע בלהפסיק להעביר שורות כשהן נגמרו
    result.push(...lines1.splice(0, i));
    result.push(...lines2.splice(0, i));
    result.push(...lines3.splice(0, i));
    i++;
}
//כתיבה של מערך התוצאות לקובץ חדש
fs.writeFileSync(path.join(__dirname, 'output.txt'), result.join('\n'));


