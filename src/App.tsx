import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/context/ThemeContext";
import { LanguageProvider } from "@/context/LanguageContext";
import NotFound from "@/pages/not-found";
import Home from "@/pages/index";
import BrandStarter from "@/pages/harga/brand-starter";
import WebsitePerusahaan from "@/pages/harga/website-perusahaan";
import CreativeDesign from "@/pages/harga/creative-design";
import BrandWebsite from "@/pages/harga/brand-website";

const queryClient = new QueryClient();

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/harga/brand-starter" component={BrandStarter} />
      <Route path="/harga/website-perusahaan" component={WebsitePerusahaan} />
      <Route path="/harga/creative-design" component={CreativeDesign} />
      <Route path="/harga/brand-website" component={BrandWebsite} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <LanguageProvider>
          <TooltipProvider>
            <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
              <Router />
            </WouterRouter>
            <Toaster />
          </TooltipProvider>
        </LanguageProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;
