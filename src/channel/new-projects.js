import atharCapture from './athar-capture.js';
import sakkCapture, { sakkDashboard } from './sakk-capture.js';
import balakCapture from './balak-capture.js';
export const newProjects={
  "sakk": {
    "id": "sakk",
    "title": "SAKK / صك",
    "cover": [
      "SAKK"
    ],
    "line": "AI-assisted post-dated cheque assessment and merchant credit decisions.",
    "intro": "A Jordanian FinTech hackathon prototype that reads cheques, checks return-risk factors, evaluates buyer history and tracks accepted cheques.",
    "medium": "FinTech / Applied AI",
    "lifecycle": "HACKATHON PROTOTYPE",
    "status": "prototype",
    "statusLabel": "2ND PLACE WINNER",
    "statusTone": "award",
    "role": "Team product development and interactive pitch",
    "personalRole": "Co-developed the competition project with the team and worked on its product and presentation. Individual component ownership is not specified here.",
    "problem": "Merchants need to evaluate cheque acceptance risk before goods leave their business.",
    "decisionTitle": "Turn cheque information into a merchant decision.",
    "architecture": {
      "title": "Cheque decision workflow",
      "nodes": [
        {
          "stage": "Cheque capture",
          "detail": "Read handwritten cheque information"
        },
        {
          "stage": "Validation",
          "detail": "Check cheque fields and return-risk factors"
        },
        {
          "stage": "Buyer assessment",
          "detail": "Evaluate buyer history"
        },
        {
          "stage": "Monitoring",
          "detail": "Track accepted cheques"
        }
      ],
      "summary": "The repository includes a PostgreSQL-backed seeded demo, optional model calls and evaluation scripts."
    },
    "engineeringDecision": {
      "decision": "Provide saved demo results for sample cheques independently of live API availability.",
      "options": "Live model calls versus a reproducible seeded demonstration."
    },
    "result": "2nd place · JOD 4,000 team prize",
    "teamOrEventContext": "Jo-FinCERT AI Hackathon; team award, not a production credit-scoring service.",
    "tech": [
      "PostgreSQL",
      "Docker Compose",
      "OpenAI API",
      "TypeScript"
    ],
    "links": [
      {
        "href": "https://github.com/L1iith/Sakk",
        "label": "Source repository",
        "type": "github"
      },
      {
        "href": "#competitions",
        "label": "Award",
        "type": "internal"
      }
    ],
    "outcomes": [
      {
        "text": "Second place at the Jo-FinCERT AI Hackathon",
        "scope": "Team award",
        "evidenceId": null
      }
    ],
    "categories": [
      "Applied AI"
    ],
    "details": [],
    "featured": true,
    "tagline": "AI-assisted post-dated cheque assessment and merchant credit decisions.",
    "media": []
  },
  "balak": {
    "id": "balak",
    "title": "Balak / بالك",
    "cover": [
      "BALAK"
    ],
    "line": "Arabic-first voice and conversational wellness reflection.",
    "intro": "A team prototype exploring preventive mental wellness through private conversations, voice check-ins and context-aware follow-ups.",
    "medium": "Speech AI / Mobile",
    "lifecycle": "HACKATHON PROTOTYPE",
    "status": "prototype",
    "statusLabel": "2ND PLACE WINNER",
    "statusTone": "award",
    "role": "Collaborative AI and mobile product development",
    "personalRole": "Contributed as a member of Team VISION alongside Raed Khalil and Sameer Abu Homus; exact component ownership is not independently documented.",
    "problem": "Arabic-speaking users may benefit from accessible, private ways to reflect on everyday stress.",
    "decisionTitle": "Explore a privacy-first Arabic wellness experience.",
    "architecture": {
      "title": "Prototype experience",
      "nodes": [
        {
          "stage": "Mobile check-in",
          "detail": "Arabic-first Flutter interface"
        },
        {
          "stage": "Speech processing",
          "detail": "Whisper and Wav2Vec2"
        },
        {
          "stage": "Local AI",
          "detail": "Gemma via Ollama"
        },
        {
          "stage": "Context",
          "detail": "Calendar-aware follow-up concept"
        }
      ],
      "summary": "Team-described stack and prototype workflow; not clinically validated."
    },
    "engineeringDecision": {
      "decision": "Explore local AI tools and an Arabic-first mobile interface.",
      "options": "Local AI processing versus dependence on a remote model service."
    },
    "result": "2nd place · GrandTech’26",
    "teamOrEventContext": "IEEE Computer Society, Hashemite University; team prototype, not a clinically validated service.",
    "tech": [
      "Flutter",
      "Whisper",
      "Wav2Vec2",
      "Gemma",
      "Ollama",
      "Google Calendar"
    ],
    "links": [
      {
        "href": "https://github.com/RKA14406/vision-team/blob/main/src/project-media.js",
        "label": "Team project record",
        "type": "github"
      },
      {
        "href": "#competitions",
        "label": "Award",
        "type": "internal"
      }
    ],
    "outcomes": [
      {
        "text": "Second place at GrandTech’26",
        "scope": "Team award",
        "evidenceId": null
      }
    ],
    "categories": [
      "Applied AI"
    ],
    "details": [],
    "featured": true,
    "tagline": "Arabic-first voice and conversational wellness reflection.",
    "media": []
  },
  "athar": {
    "id": "athar",
    "title": "Athar / أثر",
    "cover": [
      "ATHAR"
    ],
    "line": "Interactive 3D scenarios for legal and financial awareness.",
    "intro": "A hackathon prototype that places users in everyday decision scenarios and visualizes the consequences of their choices.",
    "medium": "LegalTech / Interactive 3D",
    "lifecycle": "INTERACTIVE PROTOTYPE",
    "status": "prototype",
    "statusLabel": "INTERACTIVE PROTOTYPE",
    "statusTone": "neutral",
    "role": "Interactive simulation and prototype development",
    "personalRole": "Worked on the interactive prototype and its demonstration as part of the hackathon project.",
    "problem": "Legal and financial guidance can be difficult to understand outside a realistic situation.",
    "decisionTitle": "Teach through decisions and their consequences.",
    "architecture": {
      "title": "Branching simulation",
      "nodes": [
        {
          "stage": "Scenario",
          "detail": "Everyday financial or legal situation"
        },
        {
          "stage": "Choice",
          "detail": "Select an action in context"
        },
        {
          "stage": "Consequence",
          "detail": "Visualize the outcome"
        },
        {
          "stage": "Replay",
          "detail": "Rewind and explore alternatives"
        }
      ],
      "summary": "A browser-based Three.js interactive experience. AI guidance is presented as a concept rather than a validated legal advisor."
    },
    "engineeringDecision": {
      "decision": "Use a visual branching simulation rather than a static questionnaire.",
      "options": "Static explanations versus interactive contextual decisions."
    },
    "result": "Interactive hackathon prototype",
    "teamOrEventContext": "AI in Law / legislation hackathon; no placement or production legal accuracy claimed.",
    "tech": [
      "JavaScript",
      "Three.js",
      "WebGL",
      "Branching state"
    ],
    "links": [
      {
        "href": "https://AtharVision.replit.app/",
        "label": "Prototype demo",
        "type": "demo"
      }
    ],
    "outcomes": [
      {
        "text": "Built a branching legal-awareness experience",
        "scope": "Prototype",
        "evidenceId": null
      }
    ],
    "categories": [
      "Applied AI"
    ],
    "details": [],
    "featured": true,
    "tagline": "Interactive 3D scenarios for legal and financial awareness.",
    "media": []
  }
};
newProjects.sakk.media=[{src:sakkCapture,type:'image',ready:true,alt:'SAKK cheque assessment result with risk factors, recommendation and buyer profile',caption:'Actual application screenshot · seeded demo data · cheque assessment'},{src:sakkDashboard,type:'image',ready:true,alt:'SAKK merchant dashboard with cheque exposure and upcoming payment dates',caption:'Actual application screenshot · seeded demo data · merchant dashboard'}];
newProjects.balak.media=[{src:balakCapture,type:'image',ready:true,alt:'Balak product presentation from VISION team repository',caption:'Supplied product presentation from VISION team repository; illustrative mobile interface'}];

newProjects.athar.media=[{src:atharCapture,type:'image',ready:true,alt:'Athar live 3D shop simulation: the mistaken transfer scenario',caption:'Actual live Replit capture · Level 1: الحوالة بالغلط'}];
