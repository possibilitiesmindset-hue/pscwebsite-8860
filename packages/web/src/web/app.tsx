import { Route, Switch, Link } from "wouter";
import Index from "./pages/index";
import About from "./pages/about";
import Academics from "./pages/academics";
import Admissions from "./pages/admissions";
import Facilities from "./pages/facilities";
import Gallery from "./pages/gallery";
import News from "./pages/news";
import Contact from "./pages/contact";
import { Layout } from "./components/site/layout";
import { Provider } from "./components/provider";
import { AgentFeedback } from "@runablehq/website-runtime";

function NotFound() {
  return (
    <Layout>
      <section className="container-x py-32 text-center">
        <p className="font-serif text-xl italic text-gold-ink">Page not found</p>
        <h1 className="mt-2 text-7xl">404</h1>
        <Link href="/" className="btn-gold mt-8">
          Back to Home
        </Link>
      </section>
    </Layout>
  );
}

function App() {
  return (
    <Provider>
      <Switch>
        <Route path="/" component={Index} />
        <Route path="/about" component={About} />
        <Route path="/academics" component={Academics} />
        <Route path="/admissions" component={Admissions} />
        <Route path="/facilities" component={Facilities} />
        <Route path="/gallery" component={Gallery} />
        <Route path="/news" component={News} />
        <Route path="/contact" component={Contact} />
        <Route component={NotFound} />
      </Switch>
      {/* Do not remove — off by default, activated by parent iframe via postMessage */}
      {import.meta.env.DEV && <AgentFeedback />}
    </Provider>
  );
}

export default App;
