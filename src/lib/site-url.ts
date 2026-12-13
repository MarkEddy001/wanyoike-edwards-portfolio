const siteUrl = () => {
  const configured = process.env.NEXT_PUBLIC_SITE_URL;
  const vercelProduction = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  const vercelDeployment = process.env.VERCEL_URL;
  return (configured || (vercelProduction ? `https://${vercelProduction}` : vercelDeployment ? `https://${vercelDeployment}` : "https://wanyoike-edwards-portfolio.vercel.app")).replace(/\/$/, "");
};

export default siteUrl;
