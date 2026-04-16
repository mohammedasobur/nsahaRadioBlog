import { Helmet } from "react-helmet-async";
import TopBar from "@/components/layout/TopBar";
import MainNav from "@/components/layout/MainNav";
import Footer from "@/components/layout/Footer";

const AboutPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>About Us | N'Saha Radio 96.3 FM</title>
        <meta name="description" content="Learn more about N'Saha Radio 96.3 FM, your trusted source for news and entertainment in Ghana." />
      </Helmet>
      <TopBar />
      <MainNav />
      <div className="container py-12">
        <h1 className="text-4xl font-bold mb-6">About N'Saha Radio</h1>
        <p className="text-lg text-muted-foreground">
          N'Saha Radio 96.3 FM is a leading radio station based in Tamale, Ghana.
        </p>
      </div>
      <Footer />
    </div>
  );
};

export default AboutPage;
