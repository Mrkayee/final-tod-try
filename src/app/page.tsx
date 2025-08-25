// src/app/page.tsx

// Step 1: IMPORT all the components you want to use on the page
import Landing from './Landing';
import About from './About';
import Revolution from './Revolution';
import Ecosystem from './Ecosystem';
import LiveProjects from './LiveProjects';
import Footer from './Footer';
// ... add any other components from your 'ui' folder here

// Step 2: EXPORT the main page component as the default
export default function HomePage() {
  return (
    // Step 3: USE your imported components inside the return statement
    <main>
      <Landing />
      <About />
      <Revolution />
      <Ecosystem />
      <LiveProjects />
      {/* Add your other components here in the order you want them to appear */}
      <Footer />
    </main>
  );
}
