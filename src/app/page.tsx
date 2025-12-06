import Hero from "@/components/landing/Hero";
import Categories from "@/components/landing/Categories";
import Courses from "@/components/landing/Courses";
import Features from "@/components/landing/Features";
import Stats from "@/components/landing/Stats";
import Instructors from "@/components/landing/Instructors";
import Blog from "@/components/landing/Blog";
import Newsletter from "@/components/landing/Newsletter";

export default function Home() {
  return (
    <>
      <Hero />
      <Categories />
      <Courses />
      <Features />
      <Stats />
      <Instructors />
      <Blog />
      <Newsletter />
    </>
  );
}
