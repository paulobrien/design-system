import type { Preview } from '@storybook/react-vite'
import { useState, type ReactNode } from 'react'
import { PortalHost } from '../src/internal/portal'
import '../src/styles/components.css'
import './preview.css'

function Specimen({ theme, mode, children }: { theme: string; mode: string; children: ReactNode }) {
  const [host, setHost] = useState<HTMLElement | null>(null)
  return (
    <section ref={setHost} data-theme={theme} data-mode={mode} className={`specimen ${mode}`}>
      <h2>
        {theme} · {mode}
      </h2>
      <PortalHost value={host}>{children}</PortalHost>
    </section>
  )
}

const preview: Preview = {
  parameters: {
    layout: 'fullscreen',
    options: { storySort: { order: ['Foundations', 'Components', 'Sample'] } },
  },
  decorators: [
    (Story, { parameters }) =>
      parameters.sampleTheme ? (
        <div data-theme={parameters.sampleTheme} className={parameters.dark ? 'dark' : undefined}>
          <Story />
        </div>
      ) : (
        <div className="specimens">
          {['corporate', 'fun'].flatMap((theme) =>
            ['light', 'dark'].map((mode) => (
              <Specimen key={theme + mode} theme={theme} mode={mode}>
                <Story />
              </Specimen>
            )),
          )}
        </div>
      ),
  ],
}

export default preview
