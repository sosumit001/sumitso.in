import React from "react";
import { Metadata } from "next";
import { canela_th } from "./lib/fonts";
import Article from "./components/article";
import { LatestBlogPost } from "./components/post";
import { LatestExploration } from "./components/explora-preview";
import SomeT from "./components/@ui/some-text";
import Header from "./components/header";
import Footer from "./components/footer";
import Timeline from "./components/timeline";

export const metadata: Metadata = {
  // `absolute` skips the "%s | Sumit Mor" template from the root layout
  title: {
    absolute: "Sumit Mor - Developer Advocate, WebAssembly & C Tutorials",
  },
  description:
    "Hands-on tutorials on WebAssembly, C, React and AI APIs by Sumit Mor, Developer Advocate at VideoSDK.live. Blogs, deep-dive series and videos.",
  alternates: { canonical: "/" },
};

const Page = () => {
  return (
    <>
      <Header />
      <Article>
        {/* Hero section with responsive layout */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:gap-12 mt-8 mb-12">
          <div className="lg:w-1/2 order-2 lg:order-1">
            <b className="text-xs">About</b>
            <h1 className="py-2 text-2xl">
              Sumit Mor
            </h1>

            <p className="text-lg md:text-xl mb-6 leading-relaxed">
              I'm really happy you found your way here. This
              is where I share my journey as a{" "}
              {
                <SomeT
                  text=" Youtuber "
                  href="https://www.youtube.com/@howdevyou"
                />
              }{" "}
              and blogger.
            </p>
            {/* <p className="text-lg md:text-xl mb-6 leading-relaxed">
              Feel free to reach out to me at{" "}
              <a
                href="mailto:contact@sumitso.in"
                className="text-tealBright hover:underline font-medium"
              >
                contact@sumitso.in
              </a>
              .
            </p> */}

            <Timeline />
          </div>
          <div className="lg:w-1/2 order-1 lg:order-2 mb-8 lg:mb-0">
            <img
              className="rounded-lg shadow-md max-w-full h-auto lg:max-w-md lg:ml-auto"
              src="/sumit-so-animated.gif"
              alt="Sumit Mor"
            />
          </div>
        </div>

        <LatestExploration />
        <LatestBlogPost />

        <div className="mt-8 mb-4 text-left">
          <h2
            className={`${canela_th.className} text-2xl mt-0 mb-0 md:text-3xl font-semibold`}
          >
            Future Plans
          </h2>
          <div className="mt-4 rounded-lg">
            <p className="text-lg md:text-xl leading-relaxed">
              Well, I've got a lot of things on the fire right now, like
              revamping this website! It's a work in progress, but I'm excited
              to make it a place where all my crazy ideas and late-night
              thoughts find a home. Maybe I'll start my weekly newsletter—who
              knows?
            </p>
          </div>
        </div>
      </Article>
    </>
  );
};

export default Page;
