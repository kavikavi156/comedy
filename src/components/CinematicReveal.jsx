import { useState, useEffect } from 'react'
import './CinematicReveal.css'

const CinematicReveal = ({ onComplete }) => {
    const [stage, setStage] = useState('mic') // mic, transition, person, complete
    const [micOpacity, setMicOpacity] = useState(0)
    const [personOpacity, setPersonOpacity] = useState(0)

    useEffect(() => {
        // Stage 1: Fade in mic (0-2s)
        setTimeout(() => {
            setMicOpacity(1)
        }, 300)

        // Stage 2: Hold mic (2-4s)
        setTimeout(() => {
            setStage('transition')
            // Fade out mic, fade in person simultaneously
            setMicOpacity(0)
            setTimeout(() => {
                setStage('person')
                setPersonOpacity(1)
            }, 1500)
        }, 4000)

        // Stage 3: Show person fully (4-8s)
        setTimeout(() => {
            setStage('complete')
        }, 8000)

        // Stage 4: Transition to main content (8-10s)
        setTimeout(() => {
            onComplete()
        }, 10000)
    }, [onComplete])

    return (
        <div className="reveal-container">
            {/* Microphone centered on black screen */}
            {(stage === 'mic' || stage === 'transition') && (
                <div
                    className="mic-container"
                    style={{ opacity: micOpacity }}
                >
                    <img
                        src="/mic-stand.png"
                        alt="Microphone"
                        className="mic-image"
                    />
                </div>
            )}

            {/* Person appears after mic fades */}
            {(stage === 'person' || stage === 'complete') && (
                <div
                    className="person-container"
                    style={{ opacity: personOpacity }}
                >
                    <img
                        src="/stage-performer.png"
                        alt="Comedian on Stage"
                        className="person-image"
                    />

                    {/* Overlay text appears after person is visible */}
                    {stage === 'complete' && (
                        <div className="content-overlay">
                            <h1 className="cinematic-title">LAUGHTER LABS</h1>
                            <p className="cinematic-subtitle">The Performance Begins</p>
                        </div>
                    )}
                </div>
            )}
        </div>
    )
}

export default CinematicReveal
