'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const stories = [
  {
    title: "छोटी चिड़िया की बड़ी उड़ान",
    scenes: [
      { text: "एक छोटी चिड़िया थी जो उड़ना सीख रही थी", emoji: "🐦", bg: "#87CEEB" },
      { text: "वो बार-बार गिर जाती पर हार नहीं मानती", emoji: "😢", bg: "#FFB6C1" },
      { text: "एक दिन उसने पूरे जंगल का चक्कर लगाया!", emoji: "🎉", bg: "#90EE90" },
      { text: "अब वो सबसे तेज़ उड़ने वाली चिड़िया बन गई", emoji: "⭐", bg: "#FFD700" }
    ]
  },
  {
    title: "रोबोट की दोस्ती",
    scenes: [
      { text: "एक अकेला रोबोट शहर में रहता था", emoji: "🤖", bg: "#B0C4DE" },
      { text: "उसके पास कोई दोस्त नहीं था", emoji: "😔", bg: "#DDA0DD" },
      { text: "एक दिन उसे एक पौधा मिला जिसकी देखभाल करने लगा", emoji: "🌱", bg: "#98FB98" },
      { text: "पौधा बड़ा हुआ और अब दोनों सबसे अच्छे दोस्त हैं!", emoji: "💚", bg: "#FFA07A" }
    ]
  },
  {
    title: "जादुई किताब",
    scenes: [
      { text: "मीरा को पुस्तकालय में एक पुरानी किताब मिली", emoji: "📚", bg: "#E6E6FA" },
      { text: "किताब खोलते ही वो एक जादुई दुनिया में पहुंच गई", emoji: "✨", bg: "#FF69B4" },
      { text: "वहां उसने एक खोई हुई परी को ढूंढ निकाला", emoji: "🧚", bg: "#87CEFA" },
      { text: "परी ने मीरा को धन्यवाद में एक जादुई तारा दिया", emoji: "🌟", bg: "#FFD700" }
    ]
  }
]

export default function Home() {
  const [selectedStory, setSelectedStory] = useState<number | null>(null)
  const [currentScene, setCurrentScene] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const [showDownload, setShowDownload] = useState(false)

  const playStory = (storyIndex: number) => {
    setSelectedStory(storyIndex)
    setCurrentScene(0)
    setIsPlaying(true)
    setShowDownload(false)

    const scenes = stories[storyIndex].scenes
    let scene = 0

    const interval = setInterval(() => {
      scene++
      if (scene < scenes.length) {
        setCurrentScene(scene)
      } else {
        clearInterval(interval)
        setIsPlaying(false)
        setShowDownload(true)
      }
    }, 3000)
  }

  const reset = () => {
    setSelectedStory(null)
    setCurrentScene(0)
    setIsPlaying(false)
    setShowDownload(false)
  }

  return (
    <main style={{ minHeight: '100vh', padding: '20px' }}>
      <AnimatePresence mode="wait">
        {selectedStory === null ? (
          <motion.div
            key="selection"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            style={{
              maxWidth: '600px',
              margin: '0 auto',
              textAlign: 'center'
            }}
          >
            <motion.h1
              initial={{ scale: 0.5 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", duration: 0.8 }}
              style={{
                fontSize: '3rem',
                color: 'white',
                marginBottom: '2rem',
                textShadow: '2px 2px 4px rgba(0,0,0,0.3)'
              }}
            >
              ✨ Pixar Style Story Videos
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              style={{
                color: 'white',
                fontSize: '1.2rem',
                marginBottom: '3rem',
                textShadow: '1px 1px 2px rgba(0,0,0,0.3)'
              }}
            >
              YouTube Shorts के लिए वायरल कहानियाँ चुनें! 🚀
            </motion.p>

            <div style={{ display: 'grid', gap: '20px' }}>
              {stories.map((story, index) => (
                <motion.button
                  key={index}
                  initial={{ opacity: 0, x: -50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.05, y: -5 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => playStory(index)}
                  style={{
                    padding: '30px',
                    fontSize: '1.5rem',
                    fontWeight: 'bold',
                    color: '#333',
                    background: 'white',
                    border: 'none',
                    borderRadius: '20px',
                    cursor: 'pointer',
                    boxShadow: '0 10px 30px rgba(0,0,0,0.3)',
                    transition: 'all 0.3s ease'
                  }}
                >
                  {story.title} {story.scenes[0].emoji}
                </motion.button>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              style={{
                marginTop: '3rem',
                color: 'white',
                fontSize: '0.9rem',
                textShadow: '1px 1px 2px rgba(0,0,0,0.3)'
              }}
            >
              📱 9:16 YouTube Shorts Format
            </motion.div>
          </motion.div>
        ) : (
          <motion.div
            key="story"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
              maxWidth: '450px',
              margin: '0 auto'
            }}
          >
            <motion.div
              style={{
                aspectRatio: '9/16',
                background: stories[selectedStory].scenes[currentScene].bg,
                borderRadius: '20px',
                padding: '40px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                textAlign: 'center',
                boxShadow: '0 20px 60px rgba(0,0,0,0.4)',
                position: 'relative',
                overflow: 'hidden'
              }}
            >
              <motion.div
                key={currentScene}
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: "spring", duration: 0.8 }}
                style={{
                  fontSize: '10rem',
                  marginBottom: '2rem'
                }}
              >
                {stories[selectedStory].scenes[currentScene].emoji}
              </motion.div>

              <motion.p
                key={`text-${currentScene}`}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                style={{
                  fontSize: '1.8rem',
                  fontWeight: 'bold',
                  color: '#333',
                  textShadow: '2px 2px 4px rgba(255,255,255,0.5)',
                  lineHeight: '1.6'
                }}
              >
                {stories[selectedStory].scenes[currentScene].text}
              </motion.p>

              <motion.div
                style={{
                  position: 'absolute',
                  bottom: '20px',
                  display: 'flex',
                  gap: '10px'
                }}
              >
                {stories[selectedStory].scenes.map((_, index) => (
                  <div
                    key={index}
                    style={{
                      width: '10px',
                      height: '10px',
                      borderRadius: '50%',
                      background: currentScene >= index ? '#333' : 'rgba(51,51,51,0.3)',
                      transition: 'all 0.3s ease'
                    }}
                  />
                ))}
              </motion.div>
            </motion.div>

            {showDownload && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                style={{
                  marginTop: '2rem',
                  textAlign: 'center'
                }}
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", duration: 0.5 }}
                  style={{
                    background: 'white',
                    padding: '30px',
                    borderRadius: '20px',
                    boxShadow: '0 10px 30px rgba(0,0,0,0.3)'
                  }}
                >
                  <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🎬</div>
                  <h2 style={{ color: '#333', marginBottom: '1rem' }}>कहानी पूरी हो गई!</h2>
                  <p style={{ color: '#666', marginBottom: '1.5rem' }}>
                    💡 टिप: Screen recording से इस वीडियो को YouTube Shorts पर अपलोड करें!
                  </p>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={reset}
                    style={{
                      padding: '15px 40px',
                      fontSize: '1.2rem',
                      fontWeight: 'bold',
                      color: 'white',
                      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                      border: 'none',
                      borderRadius: '50px',
                      cursor: 'pointer',
                      boxShadow: '0 5px 15px rgba(0,0,0,0.3)'
                    }}
                  >
                    🔄 नई कहानी चुनें
                  </motion.button>
                </motion.div>
              </motion.div>
            )}

            {!showDownload && (
              <motion.button
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={reset}
                style={{
                  marginTop: '2rem',
                  padding: '15px 30px',
                  fontSize: '1rem',
                  fontWeight: 'bold',
                  color: '#333',
                  background: 'white',
                  border: 'none',
                  borderRadius: '50px',
                  cursor: 'pointer',
                  display: 'block',
                  marginLeft: 'auto',
                  marginRight: 'auto',
                  boxShadow: '0 5px 15px rgba(0,0,0,0.3)'
                }}
              >
                ⏹️ रोकें
              </motion.button>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  )
}
