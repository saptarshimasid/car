import os
import json
import re
from typing import TypedDict, List, Dict, Any, Optional
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

app = FastAPI(title="Lamborghini Aventador Agent API")

# Enable CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_headers=["*"],
    allow_methods=["*"],
)

# -------------------------------------------------------------
# LangGraph Setup (with Fallback Mode if GEMINI_API_KEY is unset)
# -------------------------------------------------------------

# Try to import LangChain / LangGraph components
try:
    from langchain_core.messages import BaseMessage, HumanMessage, AIMessage, SystemMessage
    from langchain_core.prompts import ChatPromptTemplate
    from langchain_google_genai import ChatGoogleGenerativeAI
    from langgraph.graph import StateGraph, END
    HAS_LANGCHAIN = True
except ImportError:
    HAS_LANGCHAIN = False

class MessageDict(BaseModel):
    role: str
    content: str

class ChatPayload(BaseModel):
    messages: List[MessageDict]
    booking_details: Optional[Dict[str, str]] = {}

# Lamborghini Specifications Data
LAMBO_SPECS = {
    "engine": {
        "type": "V12, 60°, MPI (Multi-Point Injection)",
        "displacement": "6,498 cm³ (396.5 cu in)",
        "bore_stroke": "95 mm x 76.4 mm (3.74 in x 3.01 in)",
        "compression_ratio": "11.8 ± 0.2",
        "max_power": "740 CV (544 kW) @ 8,400 rpm",
        "max_torque": "690 Nm (507 lb-ft) @ 5,500 rpm",
        "emission_class": "Euro 6 - LEV 3"
    },
    "performance": {
        "top_speed": "> 350 km/h (217 mph)",
        "acceleration_0_100": "2.9 seconds",
        "acceleration_0_200": "8.8 seconds",
        "braking_100_0": "31 meters"
    },
    "transmission": {
        "drive": "4WD with Haldex Generation IV",
        "gearbox": "ISR (Independent Shifting Rods) 7-speed robotized gearbox",
        "clutch": "Dry double plate"
    },
    "chassis_suspension": {
        "chassis": "Carbon fiber monocoque with aluminum front and rear subframes",
        "body": "Carbon fiber engine bonnet, movable spoiler, and aluminum panels",
        "steering": "LDS (Lamborghini Dynamic Steering) & LRS (Lamborghini Rear-wheel Steering)",
        "suspension": "Push-rod magnetorheological active front/rear suspension"
    }
}

# Stateful chatbot logic
class AgentState(TypedDict):
    messages: List[Any]
    booking_details: Dict[str, str]

def parse_user_details(message: str, details: Dict[str, str]) -> Dict[str, str]:
    """Simple parser to extract booking details if user provides them."""
    msg_lower = message.lower()
    
    # Simple email regex extraction
    email_match = re.search(r'[\w\.-]+@[\w\.-]+\.\w+', message)
    if email_match:
        details["email"] = email_match.group(0)
        
    # Check for Name if not set
    if "name" not in details:
        # If user says "My name is X" or "I am X"
        name_match = re.search(r"(?:my name is|i am|this is|call me)\s+([a-zA-Z\s]+)", msg_lower)
        if name_match:
            name = name_match.group(1).strip().title()
            # Clean up trailing punctuation
            name = re.sub(r'[^\w\s]', '', name)
            details["name"] = name
        elif len(message.split()) <= 3 and "@" not in message and not any(k in msg_lower for k in ["book", "test", "drive", "hello", "hi"]):
            # If message is short and doesn't look like a command, assume it could be a name if we are expecting it
            details["name"] = message.strip()

    # Check for date / time if we are expecting it
    if "date" not in details:
        # Check for date keywords or mentions of date/time using word boundaries
        date_keywords = ["monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday", 
                         "tomorrow", "next week", "june", "july", "august", "september", "october", "at", "pm", "am"]
        if any(re.search(rf"\b{kw}\b", msg_lower) for kw in date_keywords) or re.search(r'\d{1,2}/\d{1,2}', message):
            details["date"] = message.strip()
            
    return details

def run_mock_agent(messages: List[MessageDict], booking_details: Dict[str, str]) -> Dict[str, Any]:
    """Rule-based assistant running if LangChain/Google API is not configured or fails."""
    last_user_message = messages[-1].content if messages else ""
    updated_details = parse_user_details(last_user_message, booking_details.copy())
    msg_lower = last_user_message.lower()
    
    reply = ""
    
    # 1. Handle Test Drive flow
    is_booking_request = any(kw in msg_lower for kw in ["book", "test drive", "schedule", "drive", "test-drive", "appointment"])
    
    # If the user requested booking, or we are already in the process of gathering info
    in_booking_process = len(updated_details) > 0 and not ("name" in updated_details and "email" in updated_details and "date" in updated_details)
    
    if is_booking_request or in_booking_process:
        if "name" not in updated_details:
            reply = "I'd be thrilled to set up a test drive for the Aventador S Coupé! To get started, could you please tell me your full name?"
        elif "email" not in updated_details:
            reply = f"Thank you, {updated_details['name']}. What is your email address so we can send the confirmation?"
        elif "date" not in updated_details:
            reply = "Perfect. Finally, what is your preferred date and time for the test drive at our Kutuzovsky showroom?"
        else:
            reply = f"Awesome! I've scheduled your test drive for the Lamborghini Aventador S Coupé on **{updated_details['date']}**. A confirmation email has been sent to **{updated_details['email']}**. We look forward to seeing you at our Kutuzovsky prospect showroom!"
            # Save booking locally
            try:
                bookings = []
                if os.path.exists("bookings.json"):
                    with open("bookings.json", "r") as f:
                        bookings = json.load(f)
                bookings.append(updated_details)
                with open("bookings.json", "w") as f:
                    json.dump(bookings, f, indent=2)
            except Exception as e:
                print(f"Error saving booking: {e}")
    
    # 2. Handle technical specifications queries
    elif any(kw in msg_lower for kw in ["engine", "v12", "horsepower", "power", "displacement", "torque", "specs", "specification"]):
        engine = LAMBO_SPECS["engine"]
        reply = (
            "The Lamborghini Aventador S Coupé is powered by an iconic naturally aspirated V12 engine:\n\n"
            f"• **Engine Type:** {engine['type']}\n"
            f"• **Displacement:** {engine['displacement']}\n"
            f"• **Max Power:** {engine['max_power']}\n"
            f"• **Max Torque:** {engine['max_torque']}\n"
            f"• **Compression Ratio:** {engine['compression_ratio']}\n\n"
            "Would you like to experience this power first-hand? I can help you book a test drive!"
        )
    elif any(kw in msg_lower for kw in ["speed", "acceleration", "0-100", "0 to 100", "fast", "performance"]):
        perf = LAMBO_SPECS["performance"]
        reply = (
            "The performance of the Aventador S Coupé is absolutely breathtaking:\n\n"
            f"• **Top Speed:** {perf['top_speed']}\n"
            f"• **0-100 km/h (0-62 mph):** {perf['acceleration_0_100']}\n"
            f"• **0-200 km/h (0-124 mph):** {perf['acceleration_0_200']}\n"
            f"• **Braking (100-0 km/h):** {perf['braking_100_0']}\n\n"
            "It is designed to give you a genuine racing feel on the road."
        )
    elif any(kw in msg_lower for kw in ["steering", "wheel steering", "4 wheel", "handling", "features"]):
        reply = (
            "The Aventador S Coupé features standard 4-wheel steering:\n\n"
            "• **Lamborghini Dynamic Steering (LDS):** Delivers dynamic steering response at low and medium speeds.\n"
            "• **Lamborghini Rear-wheel Steering (LRS):** The rear wheels steer in the opposite direction at low speeds for agility (reducing wheelbase), and in the same direction at high speeds for unmatched high-speed stability.\n\n"
            "This combination ensures top-notch dynamic performance in all driving conditions."
        )
    elif any(kw in msg_lower for kw in ["transmission", "gearbox", "clutch", "gear"]):
        trans = LAMBO_SPECS["transmission"]
        reply = (
            "The Aventador S Coupé is equipped with a high-performance transmission system:\n\n"
            f"• **Drive System:** {trans['drive']}\n"
            f"• **Gearbox:** {trans['gearbox']}\n"
            f"• **Clutch Type:** {trans['clutch']}\n\n"
            "It offers gear shifts in just 50 milliseconds in Corsa mode!"
        )
    else:
        # Default greeting / response
        reply = (
            "Hello! I am your Lamborghini Aventador Digital Assistant. 🏎️✨\n\n"
            "How can I help you today? You can ask me about:\n"
            "• **Technical Specifications** (Engine, Torque, Power)\n"
            "• **Performance** (Top Speed, 0-100 km/h)\n"
            "• **Key Features** (4-Wheel Steering, Chassis)\n"
            "• **Scheduling a Test Drive** (just say 'I want to book a test drive')"
        )
        
    return {
        "reply": reply,
        "booking_details": updated_details
    }

# FastAPI Routes
@app.get("/api/health")
def health_check():
    return {"status": "healthy", "has_langchain": HAS_LANGCHAIN}

@app.post("/api/chat")
async def chat_endpoint(payload: ChatPayload):
    # If Gemini API Key is configured and we have LangChain, run the model
    gemini_key = os.environ.get("GEMINI_API_KEY")
    if HAS_LANGCHAIN and gemini_key:
        try:
            # Simple LangGraph state machine powered by Gemini
            # If LangChain is installed, we initialize a simple LLM agent
            llm = ChatGoogleGenerativeAI(
                model="gemini-1.5-flash",
                google_api_key=gemini_key,
                temperature=0.3
            )
            
            # Format message list
            formatted_messages = []
            formatted_messages.append(SystemMessage(content=(
                "You are an elite Lamborghini Digital Assistant. Your goal is to guide users to book a test drive for the "
                "Lamborghini Aventador S Coupé and answer questions about its technical specs.\n\n"
                "Here are the Aventador S Coupé specs to use:\n"
                f"{json.dumps(LAMBO_SPECS, indent=2)}\n\n"
                "When booking a test drive, you need three details:\n"
                "1. User's full name\n"
                "2. User's email address\n"
                "3. Preferred date and time\n\n"
                "Keep your answers exciting, premium, and focused. If the user provides any details, confirm them."
            )))
            
            for m in payload.messages:
                if m.role == "user":
                    formatted_messages.append(HumanMessage(content=m.content))
                else:
                    formatted_messages.append(AIMessage(content=m.content))
            
            # Run model
            response = llm.invoke(formatted_messages)
            
            # Extract details using regex / simple checks to keep state updated
            updated_details = parse_user_details(payload.messages[-1].content, payload.booking_details.copy())
            
            # Check if booking is completed
            if "name" in updated_details and "email" in updated_details and "date" in updated_details:
                # Save booking locally if not already done
                try:
                    bookings = []
                    if os.path.exists("bookings.json"):
                        with open("bookings.json", "r") as f:
                            bookings = json.load(f)
                    # Check if already saved
                    if not any(b.get("email") == updated_details["email"] and b.get("date") == updated_details["date"] for b in bookings):
                        bookings.append(updated_details)
                        with open("bookings.json", "w") as f:
                            json.dump(bookings, f, indent=2)
                except Exception as e:
                    print(f"Error saving booking in LLM mode: {e}")

            return {
                "reply": response.content,
                "booking_details": updated_details
            }
        except Exception as err:
            print(f"Error invoking Gemini LLM, falling back to mock agent: {err}")
            return run_mock_agent(payload.messages, payload.booking_details)
    else:
        # Standard fallback mode
        return run_mock_agent(payload.messages, payload.booking_details)

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="127.0.0.1", port=8080, reload=True)
