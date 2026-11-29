import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { toast } from "react-toastify";
import Navbar from "../components/Navbar";
import {
  AlertCircle,
  CheckCircle2,
  ChevronRight,
  Copy,
  FileText,
  LogOut,
  Sparkles,
  Terminal,
} from "lucide-react";
import Profile from "../components/Profile";
import { useSelector } from "react-redux";
import ReactMarkdown from "react-markdown";

const BlogData = () => {
  const location = useLocation();
  const videoURL = location.state?.initialVideoUrl;
  const VITE_BACKEND_URL = import.meta.env.VITE_BACKEND_URL;
  const signInButton = useSelector((state) => state.signInButton?.value);
  const logOutButton = useSelector((state) => state.logOutButton?.value);
  const [activeTab, setActiveTab] = useState("preview");
  const [copied, setCopied] = useState(true);
  const [blog, setBlog] = useState({
    title: "",
    blogDraft: "",
    readibilityScore: "",
    seoScore: "",
    feedback: "",
    evaluation: "",
  });
  const generateBlogData = async () => {
    try {
      const response = await fetch(`${VITE_BACKEND_URL}/api/blog-data`, {
        credentials: "include",
        method: "POST",
        body: JSON.stringify({ videoId: videoURL }),
        headers: {
          "content-type": "application/json",
        },
      });

      if (!response.ok) {
        toast.error("Internal Server Error");
        return;
      }

      const data = await response.json();
      if (data.success) {
        console.log(data.result);
        setBlog(data.result);
        return;
      }
    } catch (error) {
      toast.error("Internal Server Error");
      console.log(error);
      return;
    }
  };

  const handleCopy = () => {
    if (!blogState?.blogDraft) return;
    navigator.clipboard.writeText(blogState.blogDraft);
    setCopied(true);
    toast.success("Markdown copied to clipboard!");
    setTimeout(() => setCopied(false), 2500);
  };

  useEffect(() => {
    generateBlogData();
  }, []);

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-gray-100 flex flex-col text-gray-900">
      <Navbar />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-8">
        {/* Header Breadcrumb */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 mb-6">
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 text-xs sm:text-sm text-gray-600">
            <Link to="/" className="hover:text-red-600 font-medium">
              Home
            </Link>
            <ChevronRight size={15} className="shrink-0" />
            <span className="font-semibold text-black">
              Autonomous Blog Synthesis Engine
            </span>
          </div>
          <span className="text-xs bg-red-100 text-red-700 font-semibold px-3 py-1 rounded-full border border-red-200 self-start sm:self-auto shrink-0">
            LangGraph Multi-Agent Loops
          </span>
        </div>

        {/* Input & Control Card */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-4 sm:p-6 mb-6 sm:mb-8">
          <div className="mb-4">
            <h2 className="text-lg sm:text-2xl font-bold text-black flex items-start sm:items-center gap-2 leading-snug">
              <Sparkles
                className="text-red-600 shrink-0 mt-0.5 sm:mt-0"
                size={22}
              />
              <span>YouTube Video to Publication-Ready Article</span>
            </h2>
            <p className="text-gray-600 text-xs sm:text-sm mt-1 leading-relaxed">
              Fetches transcripts, generates structured markdown, grades SEO &
              readability, and supports live human refinement.
            </p>
          </div>

          {/* Source Video URL Display */}
          <div className="w-full">
            <div className="w-full bg-gray-50 border border-gray-300 rounded-xl p-3.5 sm:p-4 text-xs sm:text-base text-gray-800 break-all">
              {videoURL || "No YouTube video URL provided"}
            </div>
          </div>
        </div>

        {/* Quality Metrics Header */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-4 sm:p-6 my-6 sm:my-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-gray-200">
            <div className="min-w-0">
              <span className="text-xs font-bold uppercase tracking-wider text-gray-500">
                Generated Article Title
              </span>
              <h1 className="text-xl sm:text-2xl font-black text-black mt-1 break-words">
                {blog.title || "Untitled Article"}
              </h1>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 shrink-0">
              {/* Verdict Badge */}
              <span
                className={`px-3.5 sm:px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 ${
                  blog.evaluation === "approved"
                    ? "bg-green-100 text-green-800 border border-green-300"
                    : "bg-amber-100 text-amber-800 border border-amber-300"
                }`}
              >
                {blog.evaluation === "approved" ? (
                  <CheckCircle2 size={15} className="text-green-600 shrink-0" />
                ) : (
                  <AlertCircle size={15} className="text-amber-600 shrink-0" />
                )}
                <span>Verdict: {blog.evaluation || "APPROVED"}</span>
              </span>

              {/* Readability Score */}
              <div className="flex-1 sm:flex-none min-w-[6.5rem] bg-gray-50 border border-gray-200 rounded-xl px-3.5 sm:px-4 py-2 text-center">
                <span className="text-[10px] uppercase font-bold text-gray-500 block">
                  Readability
                </span>
                <span className="text-sm sm:text-base font-black text-black">
                  {blog.readability_score ?? 8}{" "}
                  <span className="text-xs text-gray-500">/ 10</span>
                </span>
              </div>

              {/* SEO Score */}
              <div className="flex-1 sm:flex-none min-w-[6.5rem] bg-gray-50 border border-gray-200 rounded-xl px-3.5 sm:px-4 py-2 text-center">
                <span className="text-[10px] uppercase font-bold text-gray-500 block">
                  SEO Score
                </span>
                <span className="text-sm sm:text-base font-black text-black">
                  {blog.seo_score ?? 8}{" "}
                  <span className="text-xs text-gray-500">/ 10</span>
                </span>
              </div>
            </div>
          </div>

          {/* Feedback Note */}
          {blog.feedback && (
            <div className="mt-4 bg-gray-50 rounded-xl p-3 border border-gray-200 text-xs text-gray-700 flex flex-col sm:flex-row sm:items-start gap-1.5 sm:gap-2">
              <span className="font-bold text-black shrink-0">
                Evaluator Critique:
              </span>
              <span className="leading-relaxed">{blog.feedback}</span>
            </div>
          )}
        </div>

        {/* Workspace Tabs: Preview vs Raw Markdown vs Agent Execution Logs */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="flex overflow-x-auto border-b border-gray-200 bg-gray-50 px-3 sm:px-6">
            <button
              type="button"
              onClick={() => setActiveTab("preview")}
              className={`py-3.5 sm:py-4 px-4 sm:px-6 font-bold text-xs sm:text-sm flex items-center gap-2 border-b-2 transition cursor-pointer whitespace-nowrap shrink-0 ${
                activeTab === "preview"
                  ? "border-red-600 text-red-600 bg-white"
                  : "border-transparent text-gray-600 hover:text-black"
              }`}
            >
              <FileText size={16} />
              <span>Formatted Article Preview</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab("markdown")}
              className={`py-3.5 sm:py-4 px-4 sm:px-6 font-bold text-xs sm:text-sm flex items-center gap-2 border-b-2 transition cursor-pointer whitespace-nowrap shrink-0 ${
                activeTab === "markdown"
                  ? "border-red-600 text-red-600 bg-white"
                  : "border-transparent text-gray-600 hover:text-black"
              }`}
            >
              <Copy size={16} />
              <span>Raw Markdown Source</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab("logs")}
              className={`py-3.5 sm:py-4 px-4 sm:px-6 font-bold text-xs sm:text-sm flex items-center gap-2 border-b-2 transition cursor-pointer whitespace-nowrap shrink-0 ${
                activeTab === "logs"
                  ? "border-red-600 text-red-600 bg-white"
                  : "border-transparent text-gray-600 hover:text-black"
              }`}
            >
              <Terminal size={16} />
              <span>Agent Logs ({blog.logs?.length || 0})</span>
            </button>
          </div>

          <div className="p-4 sm:p-6 md:p-8">
            {/* Formatted Preview */}
            {activeTab === "preview" && (
              <article className="prose prose-sm sm:prose-base prose-red max-w-none overflow-x-auto prose-headings:font-bold prose-h1:text-2xl sm:prose-h1:text-3xl prose-h2:text-xl sm:prose-h2:text-2xl prose-h3:text-lg sm:prose-h3:text-xl prose-pre:bg-gray-900 prose-pre:text-gray-100 prose-pre:rounded-xl prose-pre:overflow-x-auto">
                <ReactMarkdown>{blog.blogDraft || ""}</ReactMarkdown>
              </article>
            )}

            {/* Raw Markdown Source */}
            {activeTab === "markdown" && (
              <div>
                <div className="flex flex-wrap justify-between items-center gap-2 mb-2">
                  <span className="text-xs text-gray-500 font-semibold">
                    Markdown text area (editable for quick adjustments):
                  </span>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="text-xs text-red-600 hover:underline font-bold cursor-pointer"
                  >
                    {copied ? "Copied!" : "Copy all text"}
                  </button>
                </div>
                <textarea
                  rows={16}
                  value={blog.blogDraft || ""}
                  onChange={(e) =>
                    setBlog((prev) => ({
                      ...prev,
                      blogDraft: e.target.value,
                    }))
                  }
                  className="w-full font-mono text-xs sm:text-sm bg-gray-50 border border-gray-300 rounded-xl p-3 sm:p-4 outline-none focus:bg-white focus:ring-2 focus:ring-red-600"
                />
              </div>
            )}

            {/* Agent Execution Logs */}
            {activeTab === "logs" && (
              <div className="bg-gray-950 text-emerald-400 font-mono text-xs rounded-xl p-4 sm:p-5 overflow-x-auto shadow-inner space-y-2">
                <div className="text-gray-500 pb-2 border-b border-gray-800">
                  // LangGraph Execution Trace & Node Logs
                </div>
                {blog.logs && blog.logs.length > 0 ? (
                  blog.logs.map((log, index) => (
                    <div key={index} className="flex gap-2 leading-relaxed">
                      <span className="text-gray-600 select-none shrink-0">
                        [{index + 1}]
                      </span>
                      <span className="break-words">{log}</span>
                    </div>
                  ))
                ) : (
                  <div className="text-gray-500">No logs captured.</div>
                )}
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Profile and Logout Modals from Redux */}
      {signInButton && <Profile />}
      {logOutButton && <LogOut />}
    </div>
  );
};

export default BlogData;
