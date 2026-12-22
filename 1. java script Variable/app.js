Case-sensitivity, var/let/const স্কোপ, Comma-declaration সমস্যা, Template Literal, Math/Ternary, Quote সতর্কতা) আলাদা আলাদা 
ছোট ফাংশনে ভাগ করে নিচে সাজানো হলো। এতে প্রতিটি ফাইল বা ব্লক স্বাধীনভাবে চালানো যাবে এবং আগের মতো Identifier has already been declared এরর আসবে না।


১. Case-Sensitivity ও Naming Convention (demoCaseSensitivity)

function demoCaseSensitivity() {
  const myname = "Abdullah";
  const myName = "Mohammad";
  const MYNAME = "Rokshana";

  return { myname, myName, MYNAME };
}

console.log(demoCaseSensitivity());

myname, myName, MYNAME—তিনটি আলাদা মেমোরি বাইন্ডিং।





২. var vs let vs const স্কোপ (demoScopes)


function demoScopes() {
  var legacy = "first";
  var legacy = "redeclared"; // var একই ফাংশন স্কোপে redeclare হতে পারে

  let mutableScore = 25;
  mutableScore = 26;         // let reassign করা যায়

  const PI = 3.1416;         // const-এ initial মান বাধ্যতামূলক

  let blockResult;
  if (true) {
    let blockOnly = "inside-block";
    var leakedVar = "leaked-from-if";
    blockResult = blockOnly;
  }

  return { legacy, mutableScore, PI, blockResult, leakedVar };
}

console.log(demoScopes());

et/const ব্লক ({ }) মেনে চলে, কিন্তু var if/লুপ ব্লক পেরিয়ে ফাংশন স্কোপে বেরিয়ে আসে।





৩. কমা দিয়ে ভেরিয়েবল লেখার বদলে আলাদা লাইন (createCleanProfile)

function createCleanProfile(user, age, message) {
  const cleanUser = user;
  const currentAge = age;
  const greeting = message;

  return `${cleanUser} (${currentAge}): ${greeting}`;
}

console.log(createCleanProfile("Abdullah", 30, "Hello World"));

এক লাইনে let a = 1, b = 2 না লিখে আলাদা লাইন/প্যারামিটার রাখলে diff, রিডিং ও const ব্যবহার সহজ হয়।




৪. Template Literal: Substitution, Math ও Ternary (buildBillingSummary)

function buildBillingSummary(price, tax, discount, cgpa, skill) {
  // ১. জটিল হিসাব আগে আলাদা ভেরিয়েবলে
  const totalPrice = price + tax - discount * 0.1;

  // ২. Ternary দিয়ে স্ট্যাটাস (Number রূপান্তর নিরাপদ)
  const numericCgpa = Number(cgpa);
  const goldenStatus = numericCgpa.toFixed(2) === "4.00" ? "Yes" : "No";

  // ৩. ব্যাকটিকে interpolation (ডাবল/সিঙ্গেল কোটে ${} কাজ করে না)
  const quoteTrap = "I am learning ${skill}";
  const validTemplate = `I am learning ${skill}`;

  return [
    `Total Bill: ${totalPrice} Taka.`,
    `Is Golden Student? ${goldenStatus}`,
    `Literal Trap: ${quoteTrap}`,
    `Valid Output: ${validTemplate}`,
    `Bio: My Name is ${"Abdullah"}\nAnd I am ${30} Years Old`,
  ].join("\n");
}

console.log(buildBillingSummary(500, 50, 50, 3.5, "JavaScript"));


বড় হিসাব আগে const totalPrice এ রেখে তারপর ব্যাকটিকে বসানো ক্লিন প্র্যাকটিস।

"..." বা '...' এর ভেতরে ${skill} সাধারণ টেক্সট হিসেবেই থাকে; interpolation শুধু `...` এর ভেতরে হয়।




৫. Reassignment ধাপগুলো ফাংশনে (traceNameUpdates)


function traceNameUpdates() {
  let currentName = "Abdullah Arman";
  const history = [currentName];

  currentName = "Arman Aziz";
  history.push(currentName);

  currentName = "Rokshana Aziz";
  history.push(currentName);

  return { currentName, history };
}

console.log(traceNameUpdates());

document.write দিয়ে পেজ ওভাররাইট করার বদলে ফাংশন থেকে ডেটা/লগ রিটার্ন করলে Node.js ও ব্রাউজার—দুই জায়গাতেই নিরাপদে টেস্ট করা যায়।






১. ভ্যালু বনাম typeof (inspectPrimitives)


function inspectPrimitives() {
  const initialName = "Abdullah Arman";
  const initialAge = 29;
  const initialOut = `${initialName}, ${initialAge}`;

  const singleQuotedType = typeof 'Abdullah "Arman'; // "string"
  const ageType1 = typeof 29;                         // "number"

  const doubleQuotedType = typeof "Azziz";            // "string"
  const ageType2 = typeof 28;                         // "number"

  return {
    initialOut,
    singleQuotedType,
    ageType1,
    doubleQuotedType,
    ageType2,
  };
}

console.log(inspectPrimitives());


কীভাবে কাজ করে:

typeof অপারেটর ভ্যালুর ডেটা টাইপের নাম স্ট্রিং হিসেবে ফেরত দেয় ("string", "number"), আসল ভ্যালু নয়।

'Abdullah "Arman'-এর ভেতরে সিঙ্গেল কোট শুরু-শেষ হওয়ায় ভেতরের " সাধারণ ক্যারেক্টার হিসেবে থাকে।

আগের কোডে var name = typeof ... লিখে আগের name ভ্যালুটিই মুছে যাচ্ছিল—ফাংশনে আলাদা নাম রাখলে সেটা হয় না।




২. Boolean ও typeof (inspectBooleans)

function inspectBooleans() {
  const isSubs = true;
  const isPassed = false;

  return {
    isSubsType: typeof isSubs,     // "boolean"
    isPassedType: typeof isPassed, // "boolean"
    asNumberTrue: Number(isSubs),  // 1
    asNumberFalse: Number(isPassed), // 0
  };
}

console.log(inspectBooleans());

কীভাবে কাজ করে:

typeof true এবং typeof false দুটোই "boolean" দেয়।

true মানে 1 আর false মানে 0—এটি সংখ্যায় রূপান্তরের নিয়ম (Number()), boolean ভ্যালু নিজে সংখ্যা নয়।





৩. Comparison Operators (evaluateComparisons)

function evaluateComparisons() {
  const gt = 3 > 2;    // true  (3, 2-এর চেয়ে বড়)
  const lt1 = 10 < 5;  // false (10, 5-এর চেয়ে ছোট নয়)
  const lt2 = 5 < 10;  // true  (5, 10-এর চেয়ে ছোট)

  return { gt, lt1, lt2 };
}

console.log(evaluateComparisons());

কীভাবে কাজ করে: > এবং < অপারেটর দুটি মান তুলনা করে সরাসরি boolean (true বা false) রিটার্ন করে।




৪. একসাথে চালানোর হেল্পার (runTypeLab)


function runTypeLab() {
  return {
    primitives: inspectPrimitives(),
    booleans: inspectBooleans(),
    comparisons: evaluateComparisons(),
  };
}

console.log(runTypeLab());

প্রতিটি ফাংশন শুধু return করছে আর runTypeLab() সবগুলোকে এক জায়গায় গুছিয়ে দিচ্ছে—ফলে console.log ছড়িয়ে না থেকে আউটপুট নিয়ন্ত্রণে থাকে।






একই স্কোপে name, age, cgpa ডুপ্লিকেট হয়ে SyntaxError না আসে, আর ডেটা আলাদা রেখে যেকোনো স্টুডেন্টের জন্য পুনর্ব্যবহার করা যায়।

১. Basic Student Output (formatBasicStudentOutput)

function formatBasicStudentOutput(student) {
  const cgpaText = Number(student.cgpa).toFixed(2);
  const balanceText = Number(student.accountBalance).toFixed(2);

  return [
    "-------- Student Output --------\n",
    `My name is: ${student.name}`,
    `My age is: ${student.age} years`,
    `My height is: ${student.height} ft`,
    `My address is: ${student.address}`,
    `My subject is: ${student.subject}`,
    `My grade is: ${student.grade}`,
    `My CGPA is: ${cgpaText}`,
    `My account balance is: $${balanceText}`,
  ].join("\n");
}

const basicStudent = {
  name: "Abdullah",
  address: "Gongachora, Rongpur",
  subject: "Programming",
  grade: "A",
  age: 30,
  height: 5.2,
  cgpa: 3.5,
  accountBalance: 12.25486545,
};

console.log(formatBasicStudentOutput(basicStudent));



২. Detailed Student Profile (formatDetailedStudentProfile)
এখানে অপরিবর্তনীয় (constant-style) তথ্য ও পরিবর্তনশীল (mutable/profile) 
তথ্য দুটি আলাদা সেকশনে ভাগ করে রাখা হয়েছে, কিন্তু ফাংশনের ভেতরে রাখায় গ্লোবাল স্কোপ পরিষ্কার থাকে:

function formatDetailedStudentProfile(constantData, profileData) {
  const width = 20;
  const line = (label, value) => `${label.padEnd(width)}: ${value}`;

  const cgpaText = Number(profileData.cgpa).toFixed(2);
  const balanceText = Number(profileData.accountBalance).toFixed(2);
  const marriedText = profileData.married ? "Yes" : "No";

  return [
    "================ STUDENT PROFILE ================",
    line("My name is", constantData.name),
    line("My age is", profileData.age),
    line("Date of Birth", constantData.dob),
    line("My NID Number", constantData.nidNumber),
    line("My religion is", constantData.religion),
    line("My blood group is", constantData.bloodGroup),
    "-------------------------------------------------",
    line("Study subject", profileData.subject),
    line("Current session", profileData.session),
    line("Current status", profileData.currentStatus),
    line("Current CGPA", cgpaText),
    line("My skills are", profileData.skills),
    line("Languages I know", profileData.language),
    "-------------------------------------------------",
    line("My Gmail address", profileData.gmail),
    line("Phone number", profileData.phone),
    line("Current address", profileData.address),
    line("My birth place", constantData.birthPlace),
    line("Home country", constantData.country),
    "-------------------------------------------------",
    line("My hobbies are", profileData.hobbies),
    line("Am I married?", marriedText),
    line("Account Balance", `${balanceText} BDT`),
    "=================================================",
  ].join("\n");
}

const constantInfo = {
  name: "Mohammad Abdullah",
  dob: "15-06-1997",
  bloodGroup: "B+",
  religion: "Islam",
  country: "Bangladesh",
  nidNumber: "1997541258745",
  birthPlace: "Rangpur",
};

const mutableInfo = {
  age: 30,
  cgpa: 3.5,
  address: "Gongachora, Rangpur",
  subject: "Backend Engineering",
  married: false,
  accountBalance: 89.5982145897,
  gmail: "programmeraziz216@gmail.com",
  phone: "01568451112",
  skills: "C, JavaScript, C++, Python",
  hobbies: "Coding, Reading, Traveling",
  session: "2025-26",
  currentStatus: "Student & Programmer",
  language: "Bengali, English",
};

console.log(formatDetailedStudentProfile(constantInfo, mutableInfo));




৩. বাড়তি যা জানা দরকার (বাস্তব কোড ও ব্যাকএন্ডের জন্য)

ফরম্যাটিং ফাংশনে return বনাম console.log: ফাংশন স্ট্রিং return করলে সেটি CLI-তে প্রিন্ট করতে, ফাইলে সেভ করতে, বা API রেসপন্সে পাঠাতে পারেন।

Object.freeze() (Constant ডেটার সুরক্ষা): কোনো কনফিগ বা অপরিবর্তনীয় অবজেক্ট ভুলবশত বদলে 
যাওয়া ঠেকাতে Object.freeze(constantInfo) ব্যবহার করা যায় (এটি shallow freeze করে, অর্থাৎ প্রথম লেভেলের প্রপার্টি লক করে)।

Safe Numeric Formatting: cgpa বা accountBalance যদি কখনো null, undefined, বা স্ট্রিং হিসেবে আসে, 
তবে সরাসরি .toFixed(2) না করে আগে Number.isFinite(Number(val)) চেক করা নিরাপদ।

Sensitive Data Hygiene: প্র্যাকটিস ফাইলে nidNumber, phone, gmail এর মতো তথ্য রাখলে বাস্তব Repo-তে dummy/mock 
ডেটা ব্যবহার করাই ভালো—আর skills ও language স্ট্রিংয়ের বদলে অ্যারে (["C", "JavaScript", "Python"]) রাখলে পরে ফিল্টার বা লুপ করা সহজ হয়।





১. Manual Concatenation Profile (formatManualProfile)
এখানে কোনো .padEnd() ছাড়া সরাসরি + অপারেটর দিয়ে স্ট্রিং জোড়া লাগানো


function formatManualProfile(constantData, profileData) {
  const border = "=================================================";
  const divider = "-------------------------------------------------";

  return [
    "================ STUDENT PROFILE ================",
    "Name                : " + constantData.name,
    "Age                 : " + profileData.age,
    "Date of Birth       : " + constantData.dob,
    "NID Number          : " + constantData.nidNumber,
    "Religion            : " + constantData.religion,
    "Blood Group         : " + constantData.bloodGroup,
    divider,
    "Subject             : " + profileData.subject,
    "Session             : " + profileData.session,
    "Status              : " + profileData.currentStatus,
    "CGPA                : " + Number(profileData.cgpa).toFixed(2),
    "Skills              : " + profileData.skills,
    "Languages           : " + profileData.language,
    divider,
    "Gmail               : " + profileData.gmail,
    "Phone               : " + profileData.phone,
    "Address             : " + profileData.address,
    "Birth Place         : " + constantData.birthPlace,
    "Country             : " + constantData.country,
    divider,
    "Hobbies             : " + profileData.hobbies,
    "Married             : " + (profileData.married ? "Yes" : "No"),
    "Balance             : " + Number(profileData.accountBalance).toFixed(2) + " BDT",
    border,
  ].join("\n");
}




২. Padded Template Literal Profile (formatPaddedProfile)
এখানে সেকশনভিত্তিক গ্রুপ (personal, academic, contact, extra) রেখে .padEnd(labelWidth) দিয়ে কোলন (:) এক লাইনে সাজানো হয়েছে।


function formatPaddedProfile(constantData, profileData, labelWidth = 20) {
  const formatRow = (label, value) => `${String(label).padEnd(labelWidth)} : ${value}`;
  const divider = "-".repeat(49);

  const cgpaText = Number(profileData.cgpa).toFixed(2);
  const balanceText = Number(profileData.accountBalance).toFixed(2);
  const marriedText = profileData.married ? "Yes" : "No";

  return [
    "================ STUDENT PROFILE ================",
    formatRow("Name", constantData.name),
    formatRow("Age", profileData.age),
    formatRow("Date of Birth", constantData.dob),
    formatRow("NID Number", constantData.nidNumber),
    formatRow("Religion", constantData.religion),
    formatRow("Blood Group", constantData.bloodGroup),
    divider,
    formatRow("Subject", profileData.subject),
    formatRow("Session", profileData.session),
    formatRow("Status", profileData.currentStatus),
    formatRow("CGPA", cgpaText),
    formatRow("Skills", profileData.skills),
    formatRow("Languages", profileData.language),
    divider,
    formatRow("Gmail", profileData.gmail),
    formatRow("Phone", profileData.phone),
    formatRow("Address", profileData.address),
    formatRow("Birth Place", constantData.birthPlace),
    formatRow("Country", constantData.country),
    divider,
    formatRow("Hobbies", profileData.hobbies),
    formatRow("Married", marriedText),
    formatRow("Balance", `${balanceText} BDT`),
    "=================================================",
  ].join("\n");
}





৩. বাড়তি যা যোগ করা দরকার (Clean & Safe Extension)
ক) একসাথে চালানোর Demo (runProfileDemo)


const constantProfile = Object.freeze({
  name: "Mohammad Abdullah",
  dob: "15-06-1997",
  bloodGroup: "B+",
  religion: "Islam",
  country: "Bangladesh",
  nidNumber: "1997541258745",
  birthPlace: "Rangpur",
});

const mutableProfile = {
  age: 30,
  cgpa: 3.5,
  address: "Gongachora, Rangpur",
  subject: "Backend Engineering",
  married: false,
  accountBalance: 89.5982145897,
  gmail: "programmeraziz216@gmail.com",
  phone: "01568451112",
  skills: "C, JavaScript, C++, Python",
  hobbies: "Coding, Reading, Traveling",
  session: "2025-26",
  currentStatus: "Student & Programmer",
  language: "Bengali, English",
};

function runProfileDemo() {
  return {
    manual: formatManualProfile(constantProfile, mutableProfile),
    padded: formatPaddedProfile(constantProfile, mutableProfile, 20),
  };
}

console.log(runProfileDemo().padded);


খ) নোটের ${"Name".padEnd(20)} যুক্তির সাথে ২টি ছোট উন্নতি

Safe number helper: Number.isFinite(Number(value)) ? Number(value).toFixed(2) : "N/A" ব্যবহার করলে 
undefined বা ভুল ডেটা এলে .toFixed() ক্র্যাশ করবে না।

Dynamic labelWidth: ভবিষ্যতে "Date of Birth"-এর চেয়ে বড় কোনো লেবেল এলে 
Math.max(...labels.map(l => l.length)) দিয়ে প্রস্থ অটো-ঠিক করে নিতে পারেন, যাতে হাতে ধরে 20 বাড়াতে না হয়।





এই padStart() এবং \n / Multiline Template Literal-এর নোটগুলোকে আলাদা আলাদা function-এ গুছিয়ে নিচে দেওয়া হলো—
যাতে text, name, price নিয়ে কোনো স্কোপ সংঘর্ষ না হয় এবং সংখ্যা এলেও নিরাপদে কাজ করে।


১. padStart()-এর উদাহরণগুলো ফাংশনে
ক) বেসিক স্পেস প্যাডিং ও ডিজিট ফরম্যাটিং (formatDateParts)

function formatNumberPadding(value, length, fillChar = " ") {
  return String(value).padStart(length, fillChar);
}

function formatDateParts(day, month, year) {
  const dd = formatNumberPadding(day, 2, "0");
  const mm = formatNumberPadding(month, 2, "0");
  const spacePadded = formatNumberPadding(5, 4); // "   5"

  return {
    spacePadded,
    formattedDate: `${dd}-${mm}-${year}`,
  };
}

console.log(formatDateParts(5, 9, 2026));
// { spacePadded: '   5', formattedDate: '05-09-2026' }



খ) কার্ড বা নম্বর মাস্কিং (maskSecretNumber)

function maskSecretNumber(lastDigits, totalLength = 16, maskChar = "*") {
  const cleanDigits = String(lastDigits);
  return cleanDigits.padStart(totalLength, maskChar);
}

console.log(maskSecretNumber("8890")); // "************8890"



গ) ব্যাকটিকসের ভেতর padStart() (formatPriceLine)

function formatPriceLine(price, width = 10, fillChar = ".") {
  const paddedPrice = String(price).padStart(width, fillChar);
  return `Total Price: ${paddedPrice}`;
}

console.log(formatPriceLine(500)); // "Total Price: .......500"



ঘ) দৈর্ঘ্যের নিয়ম পরীক্ষা (demoPadStartGuard)

function demoPadStartGuard() {
  const name = "Abdullah";
  const unchanged = name.padStart(5, "0"); // length 8 >= 5, তাই অপরিবর্তিত
  const fromNumber = String(5).padStart(2, "0"); // Number -> String করে তবেই padStart

  return { unchanged, fromNumber };
}

console.log(demoPadStartGuard());
// { unchanged: 'Abdullah', fromNumber: '05' }





২. \n ও Multiline Template Literal ফাংশনে


ক) \n দিয়ে ভেরিয়েবল সাজানো (buildStudentInfo)

function buildStudentInfo(name, course) {
  return `Student Info:\nName: ${name}\nCourse: ${course}`;
}

console.log(buildStudentInfo("Mohammad Abdullah", "Cyber Security & Web Development"));


খ) সরাসরি Enter দিয়ে মাল্টিলাইন স্ট্রিং (buildReceipt)

function buildReceipt(item, price, status) {
  return `Item: ${item}
Price: ${price}
Status: ${status}`;
}

console.log(buildReceipt("Laptop", "50,000 BDT", "Paid"));




৩. বাড়তি ২টি সূক্ষ্ম বিষয় (নোটের সাথে রাখার মতো)

Number-এ সরাসরি padStart() কল করলে কী হয়? (5).padStart(2, "0") দিলে TypeError আসে, 
কারণ Number প্রোটোটাইপে এই মেথড নেই; তাই String(value) দিয়ে শুরু করা সবচেয়ে নিরাপদ।

padString একাধিক অক্ষরের হলে: যেমন padStart(8, "ab") দিলে প্রয়োজন অনুযায়ী
প্যাটার্ন রিপিট হয়ে "abab8890" ধরনের আউটপুট তৈরি হয়—মাস্কিং বা জিরো-প্যাডিংয়ে সাধারণত এক অক্ষর ("*", "0") রাখাই ভালো।




১. ১৫টি আইটেমসহ সরাসরি Function (formatGroceryReceiptFromVars)

function formatGroceryReceiptFromVars(nameWidth = 25) {
  // ১. ১৫টি আইটেমের নাম
  const i1 = "Miniket Rice (5kg)";
  const i2 = "Mustard Oil (1L)";
  const i3 = "Masoor Dal (1kg)";
  const i4 = "Sugar (1kg)";
  const i5 = "Salt (1kg)";
  const i6 = "Rupchanda Oil (2L)";
  const i7 = "Aata (2kg)";
  const i8 = "Teaser Tea (400g)";
  const i9 = "Powder Milk (500g)";
  const i10 = "Onion (1kg)";
  const i11 = "Garlic (500g)";
  const i12 = "Ginger (500g)";
  const i13 = "Turmeric Powder";
  const i14 = "Chili Powder";
  const i15 = "Dish Wash Liquid";

  // ২. ১৫টি আইটেমের দাম
  const p1 = "340.00 tk";
  const p2 = "220.00 tk";
  const p3 = "130.00 tk";
  const p4 = "115.00 tk";
  const p5 = "42.00 tk";
  const p6 = "330.00 tk";
  const p7 = "95.00 tk";
  const p8 = "125.00 tk";
  const p9 = "410.00 tk";
  const p10 = "75.00 tk";
  const p11 = "90.00 tk";
  const p12 = "110.00 tk";
  const p13 = "60.00 tk";
  const p14 = "65.00 tk";
  const p15 = "85.00 tk";

  const header = `${"Product Name".padEnd(nameWidth)} | Price`;
  const divider = "-".repeat(header.length + 11);

  return `${header}
${divider}
${i1.padEnd(nameWidth, ".")} | ${p1}
${i2.padEnd(nameWidth, ".")} | ${p2}
${i3.padEnd(nameWidth, ".")} | ${p3}
${i4.padEnd(nameWidth, ".")} | ${p4}
${i5.padEnd(nameWidth, ".")} | ${p5}
${i6.padEnd(nameWidth, ".")} | ${p6}
${i7.padEnd(nameWidth, ".")} | ${p7}
${i8.padEnd(nameWidth, ".")} | ${p8}
${i9.padEnd(nameWidth, ".")} | ${p9}
${i10.padEnd(nameWidth, ".")} | ${p10}
${i11.padEnd(nameWidth, ".")} | ${p11}
${i12.padEnd(nameWidth, ".")} | ${p12}
${i13.padEnd(nameWidth, ".")} | ${p13}
${i14.padEnd(nameWidth, ".")} | ${p14}
${i15.padEnd(nameWidth, ".")} | ${p15}
${divider}`;
}

console.log(formatGroceryReceiptFromVars());




২. পুনর্ব্যবহারযোগ্য Function (buildDottedReceipt)

একই ফাংশন দিয়ে যেকোনো আইটেমের তালিকা ফরম্যাট করতে চাইলে ডেটা প্যারামিটার হিসেবে পাঠানো যায়:

function buildDottedReceipt(items, nameWidth = 25, priceWidth = 10) {
  const header = `${"Product Name".padEnd(nameWidth)} | ${"Price".padStart(priceWidth)}`;
  const divider = "-".repeat(header.length);

  const rows = items.map((item) => {
    const nameCol = String(item.name).padEnd(nameWidth, ".");
    const priceCol = String(item.price).padStart(priceWidth);
    return `${nameCol} | ${priceCol}`;
  });

  return [header, divider, ...rows, divider].join("\n");
}



৩. এই অংশের ২টি ছোট বিষয়

padEnd(25, ".") কীভাবে কাজ করে: এটি ২৫টি নতুন ডট যোগ করে না;
নামের দৈর্ঘ্য বাদ দিয়ে বাকি জায়গাটুকু ডান পাশে . দিয়ে ভরে মোট দৈর্ঘ্য 25 করে।

দাম ডান দিকে সোজা করা: padStart(priceWidth)
দিলে 42.00 tk আর 340.00 tk-এর মতো ভিন্ন দৈর্ঘ্যের দামগুলোও একদম সোজা কলামে বসে।













সামনে কীভাবে প্র্যাকটিস করলে সবচেয়ে বেশি লাভ হবে?
  
1. এই নোটগুলোকে এক জায়গায় "Foundations" হিসেবে : আর নতুন করে আলাদা i1..i15 বানাবেন নছোট লজিক দিয়ে বদলান:
যেমন রসিদের ফাংশনে subtotal, vat, discount যোগ করে return করান।পরের স্কিলের দিকে যান: 
ভেরিয়েবল ও স্ট্রিং ফরম্যাটিংয়ের পর Array/Object methods, async/await, এবং HTTP/JSON ধরলে ব্যাকএন্ড ও সিকিউরিটির আসল কাজ শুরু হবে। 


১. রসিদে subtotal, vat, discount যোগ করে return (calculateReceipt)

function calculateReceipt(items, { vatRate = 0.05, discountRate = 0 } = {}) {
  if (!Array.isArray(items) || items.length === 0) {
    return { subtotal: 0, discount: 0, vat: 0, total: 0, formatted: "Empty receipt" };
  }

  const subtotal = items.reduce((sum, item) => {
    const price = Number(item.price);
    const qty = Number(item.qty ?? 1);
    return sum + (Number.isFinite(price) && Number.isFinite(qty) ? price * qty : 0);
  }, 0);

  const discount = subtotal * discountRate;
  const taxableAmount = subtotal - discount;
  const vat = taxableAmount * vatRate;
  const total = taxableAmount + vat;

  const lines = items.map((item) => {
    const name = String(item.name).padEnd(24, ".");
    const lineTotal = (Number(item.price) * Number(item.qty ?? 1)).toFixed(2).padStart(8);
    return `${name} ${lineTotal} tk`;
  });

  const formatted = [
    ...lines,
    "-".repeat(36),
    `${"Subtotal".padEnd(24)} ${subtotal.toFixed(2).padStart(8)} tk`,
    `${"Discount".padEnd(24)} -${discount.toFixed(2).padStart(7)} tk`,
    `${"VAT".padEnd(24)} ${vat.toFixed(2).padStart(8)} tk`,
    `${"Total".padEnd(24)} ${total.toFixed(2).padStart(8)} tk`,
  ].join("\n");

  return { subtotal, discount, vat, total, formatted };
}

const cart = [
  { name: "Miniket Rice (5kg)", price: 340, qty: 1 },
  { name: "Mustard Oil (1L)", price: 220, qty: 2 },
  { name: "Salt (1kg)", price: 42, qty: 1 },
];

const receipt = calculateReceipt(cart, { vatRate: 0.05, discountRate: 0.1 });
console.log(receipt.formatted);

কী শিখলেন: i1..i15 এর বদলে অ্যারে দিয়ে reduce() করে subtotal, discount, vat, total আলাদা হিসাব করা এবং formatted স্ট্রিংসহ অবজেক্ট রিটার্ন করা।



২. Array / Object Methods দিয়ে ডেটা প্রসেসিং (summarizeStudents)

function summarizeStudents(students) {
  const activeStudents = students
    .filter((s) => s.active)
    .map((s) => ({
      name: s.name.trim(),
      cgpa: Number(s.cgpa),
      track: s.subject,
    }));

  const countByTrack = activeStudents.reduce((acc, student) => {
    acc[student.track] = (acc[student.track] ?? 0) + 1;
    return acc;
  }, {});

  const avgCgpa =
    activeStudents.length === 0
      ? 0
      : activeStudents.reduce((sum, s) => sum + s.cgpa, 0) / activeStudents.length;

  return {
    activeCount: activeStudents.length,
    avgCgpa: Number(avgCgpa.toFixed(2)),
    countByTrack,
  };
}

const studentRecords = [
  { name: " Mohammad ", roll: "101", subject: "Backend", cgpa: 3.5, active: true },
  { name: "Abdullah", roll: "102", subject: "Frontend", cgpa: 3.7, active: true },
  { name: "Aziz", roll: "103", subject: "Backend", cgpa: 3.2, active: false },
];

console.log(summarizeStudents(studentRecords));

কী শিখলেন: filter() -- map() --- reduce() পাইপলাইন এবং অবজেক্টে কাউন্ট (acc[key]) জমানোর প্যাটার্ন।




৩. async/await + HTTP/JSON + Validation (fetchUserProfileSafe)


async function fetchUserProfileSafe(url, timeoutMs = 5000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const response = await fetch(url, {
      method: "GET",
      headers: { Accept: "application/json" },
      signal: controller.signal,
    });

    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`);
    }

    const data = await response.json();

    // মৌলিক schema check (security/hygiene-এর প্রথম ধাপ)
    if (typeof data !== "object" || data === null || typeof data.name !== "string") {
      throw new Error("Invalid JSON payload");
    }

    return {
      ok: true,
      name: data.name.trim(),
      role: typeof data.role === "string" ? data.role : "user",
    };
  } catch (error) {
    return {
      ok: false,
      error: error instanceof Error ? error.message : "Unknown error",
    };
  } finally {
    clearTimeout(timer);
  }
}

// ব্যবহারের উদাহরণ (Node 18+ বা ব্রাউজারে):
// fetchUserProfileSafe("https://jsonplaceholder.typicode.com/users/1").then(console.log);


কী শিখলেন: response.ok চেক, AbortController দিয়ে timeout, JSON shape validation, এবং try/catch/finally দিয়ে রিসোর্স ক্লিনআপ।


ছোট প্র্যাকটিস টাস্ক 
calculateReceipt-এ discountRate ঋণাত্মক (যেমন -0.2) বা 1-এর বেশি এলে কী হবে—একটি guard (Math.min(Math.max(discountRate, 0), 1)) বসিয়ে নিজে টেস্ট করে।
