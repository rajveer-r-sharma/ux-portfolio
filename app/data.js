export const root="/ux-portfolio";
export const projects=[
  {
    "slug": "class-staple",
    "name": "Class Staple",
    "outcome": "A demo store where shoppers can choose a shirt, check the total and find their saved order after reloading.",
    "tag": "Brand & interface design",
    "status": "Both demo checkouts live · Version A chosen · peer fixes and retries completed",
    "problem": "Help students picture a simple white tee in their everyday outfit.",
    "contribution": "I chose the student audience, modernist direction and optional trouser preview, then checked the shopping interaction.",
    "decision": "The modernist layout and optional navy/black trouser preview fit students who want confidence without feeling flashy. I chose checkout A because its single page keeps information and corrections easy to reach; Jishnu also preferred A. Later clothing-source checks led to a clear demo-size note rather than unsupported fit advice.",
    "checks": "I placed demo orders in both versions for two size M shirts totaling $56 and confirmed the same reference and total after reloading. Missing-size attempts were blocked. I also checked keyboard navigation and a narrow layout. These are my reported observations, not classmate test results.",
    "feedback": "Jishnu made the same purchase in both versions without coaching. He preferred A because navigation was easier. In B, the extra steps initially made him unsure whether his order had saved. He later reported that neither version let him delete a saved order.",
    "changes": "Both versions now show a clear saved-order confirmation with a link to Order history. Jishnu retried both, understood that the order was saved, and found the same reference and total after reload. Both versions also have Delete saved order with confirmation. On his retry, canceling kept the record; confirming deletion removed it after reload while other orders kept their references and totals.",
    "credit": "I directed the audience and design choices. Codex helped research references, write the implementation and run checks.",
    "next": "Present the working purchase, reload and deletion checks. Complete the separate Research and Plan feedback requirements. The $28 price, sizes and orders are fictional; the store does not charge or ship anything.",
    "repo": "https://github.com/rajveer-r-sharma/Brand-Studio-Webpage",
    "live": "https://rajveer-r-sharma.github.io/Brand-Studio-Webpage/",
    "evidence": "https://github.com/rajveer-r-sharma/Brand-Studio-Webpage/blob/main/docs/tshirt-improve.md"
  },
  {
    "slug": "peer-tutoring",
    "name": "Peer tutoring",
    "outcome": "Working demo · In progress. Students can choose a subject, compare tutors and prices, and save a booking in their browser.",
    "tag": "Research & usability review",
    "status": "Both booking demos live · my checks recorded · team feedback follow-ups pending",
    "problem": "Help a student find a tutor, price and available time for one session.",
    "contribution": "I checked Wyzant and Varsity Tutors, supported visible pricing and times, and tested both booking versions with a keyboard and on a real phone. I discussed the contributions with Jishnu and completed a guided review of subject validation and matching.",
    "decision": "I prefer Version A because tutor information, prices and time slots are directly visible and easier to access.",
    "checks": "I confirmed both versions retained the same booking reference and price after reload. Confirming without a time showed an error and added no booking. In B, finding a tutor without a subject was blocked. I explained that a subject helps match the tutor to what a student needs help with. Both versions were readable and usable on my phone with nothing cut off. I also checked the fictional-data and no-payment notice. These are my reported checks; the code discussion was guided, not an independent review of the entire codebase.",
    "feedback": "My research and checks support showing prices and time slots before booking. The team record reports an outside-classmate review and retry; I did not personally observe that session.",
    "changes": "The team added subject selection and filtering, a chosen-session summary, clearer cancellation feedback and a fictional session-length/mode note. The shared record reports an outside classmate’s successful retry. My contribution and check records are merged in PRs #6, #7 and #8. My Varsity Tutors source retry resolved issue #5. A fresh publication passed 21 rule/server tests and 27 browser tests.",
    "credit": "Jishnu built the booking versions and automated tests with AI assistance. My contribution is research, design reasoning and review. Codex helped document my checks and explain one validation rule.",
    "next": "Jishnu’s research retry on issue #2 remains pending. Clearly identify and link the outside reviewer’s feedback and retry. The team record defers calendar dates and choosing online versus on-campus sessions. Keep this article updated as the remaining team work is finished.",
    "repo": "https://github.com/JishnuMukh/IS117-group-business",
    "live": "https://jishnumukh.github.io/IS117-group-business/",
    "evidence": "https://github.com/JishnuMukh/IS117-group-business/blob/main/docs/research.md"
  }
];
