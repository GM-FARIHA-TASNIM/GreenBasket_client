import { useState, type FormEvent } from "react";
import { Bot, Send, Sparkles, UserRound, Leaf, RotateCcw } from "lucide-react";

type Message = {
  role: "user" | "assistant";
  text: string;
};

const suggestions = [
  "Suggest a healthy weekly grocery list",
  "What fruits are rich in vitamin C?",
  "Suggest ingredients for a vegetable salad",
  "How can I reduce my grocery budget?",
];

const getDemoReply = (question: string) => {
  const q = question.toLowerCase();

  if (q.includes("budget") || q.includes("cheap")) {
    return "To save on groceries, plan meals before shopping, compare unit prices, buy seasonal vegetables, and choose products that can be used in multiple recipes. GreenBasket's special offers can also help you save!";
  }

  if (q.includes("vitamin c") || q.includes("fruit")) {
    return "Some vitamin C-rich fruits include oranges, guavas, lemons, kiwis and strawberries. Try adding a variety of fresh fruits to your daily meals.";
  }

  if (q.includes("salad") || q.includes("vegetable")) {
    return "For a simple vegetable salad, try fresh cucumber, tomatoes, carrots, lettuce and lemon juice. Wash the vegetables thoroughly and mix them just before serving.";
  }

  return "Here is a simple grocery planning tip: include seasonal fruits, fresh vegetables, protein sources, dairy products and whole grains in your weekly list. Plan meals first, then shop according to your needs. For personalized suggestions, the live Gemini assistant will be connected through our backend.";
};

const GroceryAssistant = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      text: "Hello! I'm your GreenBasket Grocery Assistant. I can help you plan grocery lists, discover healthy ingredients and make smarter shopping decisions. What would you like to know?",
    },
  ]);
  const [question, setQuestion] = useState("");

  const sendMessage = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;

    setMessages((current) => [
      ...current,
      { role: "user", text: trimmed },
      { role: "assistant", text: getDemoReply(trimmed) },
    ]);
    setQuestion("");
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    sendMessage(question);
  };

  const resetChat = () => {
    setMessages([
      {
        role: "assistant",
        text: "Hello again! What grocery question can I help you with?",
      },
    ]);
  };

  return (
    <section className="min-h-screen bg-gray-50 px-4 py-10 sm:px-6">
      <div className="mx-auto max-w-5xl">
        <div className="mb-7 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-light text-brand">
            <Bot size={34} />
          </div>
          <div className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-brand">
            <Sparkles size={16} /> SMART GROCERY ASSISTANT
          </div>
          <h1 className="mt-2 font-heading text-3xl font-extrabold text-brand-dark sm:text-4xl">
            Ask GreenBasket AI
          </h1>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-gray-500">
            Get grocery ideas, meal planning suggestions and helpful shopping
            tips.
          </p>
        </div>

        <div className="overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-sm">
          <div className="flex items-center justify-between border-b border-gray-100 p-4 sm:px-6">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brand text-white">
                <Leaf size={21} />
              </div>
              <div>
                <h2 className="font-bold text-brand-dark">
                  GreenBasket Assistant
                </h2>
                <p className="text-xs text-green-600">
                  Grocery help and suggestions
                </p>
              </div>
            </div>
            <button
              onClick={resetChat}
              className="flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-semibold text-gray-500 hover:bg-gray-100"
            >
              <RotateCcw size={15} /> Reset
            </button>
          </div>

          <div className="flex  min-height: 390px; max-height: 520px; flex-col gap-5 overflow-y-auto bg-gray-50 p-4 sm:p-6">
            {messages.map((message, index) => (
              <div
                key={index}
                className={`flex items-start gap-3 ${
                  message.role === "user" ? "flex-row-reverse" : ""
                }`}
              >
                <div
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${
                    message.role === "user"
                      ? "bg-gray-200 text-gray-700"
                      : "bg-brand text-white"
                  }`}
                >
                  {message.role === "user" ? (
                    <UserRound size={18} />
                  ) : (
                    <Bot size={19} />
                  )}
                </div>
                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-6 ${
                    message.role === "user"
                      ? "rounded-tr-sm bg-brand text-white"
                      : "rounded-tl-sm border border-gray-100 bg-white text-gray-700"
                  }`}
                >
                  {message.text}
                </div>
              </div>
            ))}
          </div>

          <div className="border-t border-gray-100 p-4 sm:p-6">
            <p className="mb-3 text-xs font-bold uppercase tracking-wide text-gray-400">
              Try asking
            </p>
            <div className="mb-5 flex flex-wrap gap-2">
              {suggestions.map((item) => (
                <button
                  key={item}
                  onClick={() => sendMessage(item)}
                  className="rounded-full border border-gray-200 px-3 py-2 text-xs font-medium text-gray-600 transition hover:border-brand hover:bg-brand-light hover:text-brand"
                >
                  {item}
                </button>
              ))}
            </div>

            <form onSubmit={handleSubmit} className="flex gap-2">
              <input
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                placeholder="Ask anything about groceries..."
                className="min-w-0 flex-1 rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-brand focus:ring-2 focus:ring-green-100"
              />
              <button
                type="submit"
                disabled={!question.trim()}
                className="flex items-center justify-center gap-2 rounded-xl bg-brand px-4 py-3 font-bold text-white transition hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Send size={18} />
                <span className="hidden sm:inline">Send</span>
              </button>
            </form>
            <p className="mt-3 text-center text-xs text-gray-400">
              Demo assistant responses. Gemini API integration will be added
              through the server.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GroceryAssistant;
