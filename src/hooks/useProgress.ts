import { useState, useEffect } from 'react'

export function useProgress() {
  const [completedSteps, setCompletedSteps] = useState<string[]>([])

  useEffect(() => {
    const saved = localStorage.getItem('labbaik_progress')
    if (saved) {
      try {
        setCompletedSteps(JSON.parse(saved))
      } catch (e) {
        console.error('Failed to load progress', e)
      }
    }
  }, [])

  const toggleStep = (stepId: string) => {
    const newSteps = completedSteps.includes(stepId)
      ? completedSteps.filter(id => id !== stepId)
      : [...completedSteps, stepId]
    
    setCompletedSteps(newSteps)
    localStorage.setItem('labbaik_progress', JSON.stringify(newSteps))
  }

  const isCompleted = (stepId: string) => completedSteps.includes(stepId)

  const getOverallProgress = (totalSteps: number) => {
    if (totalSteps === 0) return 0
    return Math.round((completedSteps.length / totalSteps) * 100)
  }

  return { completedSteps, toggleStep, isCompleted, getOverallProgress }
}
