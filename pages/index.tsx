import type { NextPage } from "next";
import Head from "next/head";
import { Layout, PageComponents } from "../components";

const Homepage: NextPage = () => {
  return (
    <>
      <Head>
        <title>Suphakorn Homnan — Portfolio</title>
        <meta name="description" content="Portfolio of Suphakorn Homnan — Data Analyst & Software Engineer based in Bangkok, Thailand." />
        <meta property="og:title" content="Suphakorn Homnan — Portfolio" />
        <meta property="og:description" content="Data Analyst & Software Engineer specialising in Python, SQL, TypeScript, and Cloud." />
        <meta property="og:type" content="website" />
      </Head>
      <Layout>
        <PageComponents />
      </Layout>
    </>
  );
};

export default Homepage;
