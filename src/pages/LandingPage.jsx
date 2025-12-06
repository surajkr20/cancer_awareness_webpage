import React, { useEffect, useState } from "react";
import Nav from "../components/Nav";
import Footer from "../components/Footer";
import { Link, useNavigate } from "react-router-dom";
import Contact from "./Contact";
import axios from "axios";

const LandingPage = () => {
  const [quote, setQuote] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const fetchQuotes = async () => {
    setLoading(true);
    try {
      const response = await axios.get("https://dummyjson.com/quotes");
      const quotesArray = response.data.quotes;

      const randomQuote =
        quotesArray[Math.floor(Math.random() * quotesArray.length)];

      setQuote(randomQuote.quote);
      setLoading(false);
      setError(null);
    } catch (error) {
      console.log("Error fetching data", error.message);
      setLoading(false);
      setError(error.message);
    }
  };

  return (
    <div className="w-full min-h-screen flex flex-col items-center justify-between overflow-hidden">
      {/* A Simple Nav bar for all pages with responsiveness */}
      <Nav />

      {/* main section */}
      <main className="flex flex-col items-center justify-center md:gap-3 gap-3 px-4 md:px-0">
        <div className="flex flex-col items-center gap-1.5">
          <h1 className="font-serif md:text-5xl text-center text-2xl mt-4 text-red-300 md:border-b-0 border-b">
            Support, Awareness & Hope
          </h1>

          <p className="text-center font-medium font-stretch-90% ">
            We connect patients, caregivers and supporters. Join our efforts to
            spread cancer awareness, access resources, and find the community
            you need.
          </p>

          {/* showing random quotes from api */}
          <div className="flex flex-col items-center justify-center gap-2 p-2">
            {!quote ? (
              <p className="text-center font-stretch-expanded font-serif text-amber-200 px-10 border-white rounded-2xl">
                Try not to become a man of success, but rather become a man of
                value
              </p>
            ) : (
              <p className="text-center p-2 font-stretch-expanded font-serif font-light text-amber-200 border border-white rounded-2xl">
                {quote}
              </p>
            )}
            
            {error && (
              <p className="text-center p-2 font-stretch-expanded font-serif font-light text-amber-200 border border-white rounded-2xl">
                Failed to load quote. Try again.
              </p>
            )}

            <button onClick={fetchQuotes} className="md:w-[250px] w-full">
              {loading ? "loading.." : "Click here for new quotes"}
            </button>
          </div>
        </div>

        {/* Banner — Cancer Awareness program */}
        <div className="flex items-center justify-center md:mb-2 ">
          <img
            className="object-contain rounded-2xl hover:shadow-2xl"
            alt="Cancer awareness banner"
            src="https://cdn.pixabay.com/photo/2024/09/18/07/06/ai-generated-9055476_1280.jpg"
          />
        </div>

        <div className="w-full flex flex-col items-center gap-2 mb-4">
          <h2 className="font-serif font-light text-amber-200">
            Get in touch — we’d love to hear from you
          </h2>
          <button
            className="md:w-[200px] w-full"
            onClick={() => navigate("/contact")}
          >
            Connect with us
          </button>
        </div>
      </main>

      {/*  A Simple footer for all pages with responsiveness */}
      <Footer />
    </div>
  );
};

export default LandingPage;
