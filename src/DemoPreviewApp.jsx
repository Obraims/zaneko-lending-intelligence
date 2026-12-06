import { useState } from 'react';
import DemoWorkspace from './components/DemoWorkspace';
import PublicLanding from './components/PublicLanding';

export default function DemoPreviewApp() {
    const [demoPreview, setDemoPreview] = useState(false);

    if (!demoPreview) {
        return <PublicLanding onPreviewDemo={() => setDemoPreview(true)} />;
    }

    return <DemoWorkspace onExit={() => setDemoPreview(false)} />;
}
