import { useState } from 'react';
import PublicLanding from './components/PublicLanding';
import SandboxExperience from './SandboxExperience';
export default function DemoPreviewApp() {
    const [demoPreview, setDemoPreview] = useState(false);
    if (!demoPreview) {
        return <PublicLanding onPreviewDemo={() => setDemoPreview(true)}/>;
    }
    return <SandboxExperience onExitDemo={() => setDemoPreview(false)}/>;
}
