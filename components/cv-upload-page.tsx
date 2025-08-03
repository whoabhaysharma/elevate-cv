'use client'

import { useState, useRef } from 'react'
import { Upload, X, Send, FileText } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

export default function CVUploadPage() {
  const [isUploaded, setIsUploaded] = useState(false)
  const [uploadedFile, setUploadedFile] = useState<File | null>(null)
  const [chatMessages, setChatMessages] = useState<Array<{role: 'user' | 'assistant', content: string}>>([])
  const [currentMessage, setCurrentMessage] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [isTyping, setIsTyping] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file && file.type === 'application/pdf') {
      setUploadedFile(file)
      setIsUploaded(true)
      // Add initial chatbot message
      setChatMessages([
        {
          role: 'assistant',
          content: `Great! I've received your CV "${file.name}". How would you like me to help you improve it? I can help with formatting, content optimization, skill highlighting, or any specific modifications you have in mind.`
        }
      ])
    } else {
      alert('Please upload a PDF file.')
    }
  }

  const handleSendMessage = async () => {
    if (!currentMessage.trim()) return

    const newMessage = { role: 'user' as const, content: currentMessage }
    setChatMessages(prev => [...prev, newMessage])
    setCurrentMessage('')
    setIsLoading(true)

    // Simulate AI response (replace with actual AI integration)
    setTimeout(() => {
      const responses = [
        "I understand you'd like to improve that section. Let me analyze your CV and provide specific suggestions for enhancement.",
        "That's a great idea! I can help you restructure that part to make it more impactful and ATS-friendly.",
        "Excellent choice! I'll help you optimize that area to better showcase your strengths and achievements.",
        "Perfect! I can assist with that modification. Let me provide you with some tailored recommendations."
      ]
      
      const randomResponse = responses[Math.floor(Math.random() * responses.length)]
      setChatMessages(prev => [...prev, { role: 'assistant', content: randomResponse }])
      setIsLoading(false)
    }, 1500)
  }

  const handleReset = () => {
    setIsUploaded(false)
    setUploadedFile(null)
    setChatMessages([])
    setCurrentMessage('')
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  return (
    <div className="min-h-screen bg-background dark:bg-background">
      {/* Premium Professional Header */}
      <div className="relative overflow-hidden">
        {/* Background Elements */}
        <div className="absolute top-0 left-0 w-full h-full">
          <div className="absolute top-[10%] right-[5%] w-64 h-64 rounded-full bg-primary opacity-10 blur-3xl animate-gentle-float"></div>
          <div className="absolute bottom-[20%] left-[10%] w-80 h-80 rounded-full bg-accent opacity-10 blur-3xl animation-delay-150 animate-gentle-float"></div>
        </div>
        
        {/* Header Content */}
        <div className="relative premium-gradient-blue animate-gradient-shift">
          <div className="container mx-auto px-6 py-20">
            <div className="text-center animate-fade-in-up">
              <div className="flex justify-center items-center mb-4">
                <FileText className="text-white h-12 w-12 mr-3" />
                <h1 className="text-5xl md:text-7xl font-bold text-white tracking-tight">
                  Elevate<span className="text-amber-300">CV</span>
                </h1>
              </div>
              <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto leading-relaxed mt-6 font-light">
                Transform your resume with AI-powered precision and professional insights
              </p>
              <div className="mt-12 flex justify-center">
                <div className="h-1.5 w-32 bg-white/30 rounded-full overflow-hidden">
                  <div className="h-full w-full animate-shimmer"></div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Wave Shape Divider */}
          <div className="absolute bottom-0 left-0 w-full overflow-hidden">
            <svg className="relative block w-full h-16 md:h-24" viewBox="0 0 1200 120" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.8C59.71,118.11,140.61,111.31,218.93,101.2C295.71,90.39,274.66,67.53,321.39,56.44Z" 
                className="fill-background dark:fill-background"></path>
            </svg>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 py-16">

        {!isUploaded ? (
          /* Premium Upload Section */
          <div className="flex flex-col items-center justify-center min-h-[60vh] py-12">
            <div className="relative animate-fade-in-up">
              {/* Advanced glow effects */}
              <div className="absolute -inset-20 bg-gradient-to-r from-primary/20 via-accent/20 to-primary/20 rounded-full blur-3xl opacity-70 animate-gradient-shift"></div>
              <div className="absolute -inset-12 bg-gradient-to-r from-accent/30 to-primary/30 rounded-full blur-2xl opacity-50 animate-rotate-gradient"></div>
              
              {/* Premium upload button with effects */}
              <button
                onClick={() => fileInputRef.current?.click()}
                className="relative group w-96 h-96 bg-card dark:bg-card glass-effect dark:glass-effect-dark rounded-full shadow-hard hover:shadow-glow transition-all duration-700 transform hover:scale-[1.02] border border-white/20 dark:border-white/10 overflow-hidden"
                aria-label="Upload your CV"
              >
                {/* Interactive gradient border effect */}
                <div className="absolute inset-0 rounded-full premium-gradient-blue opacity-0 group-hover:opacity-100 transition-all duration-500 p-[3px]">
                  <div className="w-full h-full bg-card dark:bg-card rounded-full"></div>
                </div>
                
                {/* Subtle ring pulse animation */}
                <div className="absolute inset-0 rounded-full border-8 border-primary/20 dark:border-primary/10 animate-pulse opacity-0 group-hover:opacity-100"></div>
                
                <div className="relative flex flex-col items-center justify-center h-full space-y-8 px-12">
                  {/* Premium upload icon with effects */}
                  <div className="p-8 premium-gradient-blue rounded-full text-white shadow-glow group-hover:shadow-glow-purple transition-all duration-500">
                    <Upload size={56} className="group-hover:scale-110 transition-transform duration-300" />
                  </div>
                  <div className="text-center space-y-4">
                    <h2 className="text-3xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                      Upload Your CV
                    </h2>
                    <p className="text-foreground/80 dark:text-foreground/80 text-lg leading-relaxed">
                      Drop your PDF resume here or click to browse
                    </p>
                    <div className="mt-4 px-4 py-2 rounded-full bg-secondary/50 dark:bg-secondary/20">
                      <span className="text-sm text-muted-foreground">Supports PDF format</span>
                    </div>
                  </div>
                </div>
              </button>
            </div>

            {/* Hidden file input */}
            <input
              ref={fileInputRef}
              type="file"
              accept=".pdf"
              onChange={handleFileUpload}
              className="hidden"
            />

            {/* Premium Features Grid */}
            <div className="mt-28 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
              <div className="group animate-fade-in-up" style={{ animationDelay: '100ms' }}>
                <div className="relative h-full glass-effect dark:glass-effect-dark rounded-3xl p-1 shadow-medium overflow-hidden transition-all duration-500 hover:shadow-glow">
                  <div className="absolute inset-0 premium-gradient-blue opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <div className="relative h-full bg-card dark:bg-card rounded-[calc(1.5rem-4px)] p-8 z-10 flex flex-col items-center text-center">
                    <div className="mb-6 transform group-hover:-translate-y-1 transition-transform duration-300">
                      <div className="relative">
                        <div className="absolute -inset-1.5 premium-gradient-blue rounded-xl blur-sm opacity-70 group-hover:opacity-100 transition-opacity duration-500"></div>
                        <div className="relative w-16 h-16 premium-gradient-blue rounded-xl flex items-center justify-center p-4">
                          <FileText className="text-white" size={32} />
                        </div>
                      </div>
                    </div>
                    <h3 className="text-2xl font-bold text-foreground dark:text-foreground mb-3 group-hover:text-primary transition-colors duration-300">
                      AI-Powered Analysis
                    </h3>
                    <p className="text-muted-foreground dark:text-muted-foreground leading-relaxed flex-grow">
                      Our advanced algorithms analyze every aspect of your CV, from formatting and structure to keyword optimization for ATS systems
                    </p>
                    <div className="h-1 w-12 bg-primary/30 rounded-full mt-6 group-hover:w-full transition-all duration-500"></div>
                  </div>
                </div>
              </div>
              
              <div className="group animate-fade-in-up" style={{ animationDelay: '300ms' }}>
                <div className="relative h-full glass-effect dark:glass-effect-dark rounded-3xl p-1 shadow-medium overflow-hidden transition-all duration-500 hover:shadow-glow-purple">
                  <div className="absolute inset-0 premium-gradient-purple opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <div className="relative h-full bg-card dark:bg-card rounded-[calc(1.5rem-4px)] p-8 z-10 flex flex-col items-center text-center">
                    <div className="mb-6 transform group-hover:-translate-y-1 transition-transform duration-300">
                      <div className="relative">
                        <div className="absolute -inset-1.5 premium-gradient-purple rounded-xl blur-sm opacity-70 group-hover:opacity-100 transition-opacity duration-500"></div>
                        <div className="relative w-16 h-16 premium-gradient-purple rounded-xl flex items-center justify-center p-4">
                          <Upload className="text-white" size={32} />
                        </div>
                      </div>
                    </div>
                    <h3 className="text-2xl font-bold text-foreground dark:text-foreground mb-3 group-hover:text-accent transition-colors duration-300">
                      Smart Processing
                    </h3>
                    <p className="text-muted-foreground dark:text-muted-foreground leading-relaxed flex-grow">
                      Secure and instant document processing with intelligent extraction of skills, experience, and qualifications to provide targeted advice
                    </p>
                    <div className="h-1 w-12 bg-accent/30 rounded-full mt-6 group-hover:w-full transition-all duration-500"></div>
                  </div>
                </div>
              </div>
              
              <div className="group animate-fade-in-up" style={{ animationDelay: '500ms' }}>
                <div className="relative h-full glass-effect dark:glass-effect-dark rounded-3xl p-1 shadow-medium overflow-hidden transition-all duration-500 hover:shadow-glow">
                  <div className="absolute inset-0 premium-gradient-teal opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <div className="relative h-full bg-card dark:bg-card rounded-[calc(1.5rem-4px)] p-8 z-10 flex flex-col items-center text-center">
                    <div className="mb-6 transform group-hover:-translate-y-1 transition-transform duration-300">
                      <div className="relative">
                        <div className="absolute -inset-1.5 premium-gradient-teal rounded-xl blur-sm opacity-70 group-hover:opacity-100 transition-opacity duration-500"></div>
                        <div className="relative w-16 h-16 premium-gradient-teal rounded-xl flex items-center justify-center p-4">
                          <Send className="text-white" size={32} />
                        </div>
                      </div>
                    </div>
                    <h3 className="text-2xl font-bold text-foreground dark:text-foreground mb-3 group-hover:text-primary transition-colors duration-300">
                      Expert Guidance
                    </h3>
                    <p className="text-muted-foreground dark:text-muted-foreground leading-relaxed flex-grow">
                      Receive personalized, industry-specific recommendations to enhance your CV's impact and significantly improve your chances of landing interviews
                    </p>
                    <div className="h-1 w-12 bg-primary/30 rounded-full mt-6 group-hover:w-full transition-all duration-500"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* Premium Chat Interface */
          <div className="max-w-6xl mx-auto animate-fade-in-up">
            {/* Premium File Status Card */}
            <div className="relative glass-effect dark:glass-effect-dark rounded-3xl p-0.5 mb-10 shadow-medium overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 premium-gradient-blue"></div>
              <div className="bg-card dark:bg-card rounded-[calc(1.5rem-2px)] p-6 md:p-8">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                  <div className="flex items-center gap-6">
                    <div className="relative">
                      <div className="absolute -inset-2 premium-gradient-teal rounded-2xl blur-md opacity-70"></div>
                      <div className="relative w-16 h-16 premium-gradient-teal rounded-xl flex items-center justify-center p-4">
                        <FileText className="text-white" size={28} />
                      </div>
                    </div>
                    <div>
                      <div className="flex items-center gap-3">
                        <h3 className="text-xl font-semibold text-foreground dark:text-foreground">
                          {uploadedFile?.name}
                        </h3>
                        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400">
                          Ready
                        </span>
                      </div>
                      <p className="text-muted-foreground mt-1 flex items-center">
                        <span className="inline-block w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></span>
                        Document uploaded successfully • AI analysis in progress
                      </p>
                    </div>
                  </div>
                  <Button
                    onClick={handleReset}
                    variant="outline"
                    size="sm"
                    className="shadow-soft hover:shadow-medium text-muted-foreground hover:text-foreground border-primary/20 hover:border-primary/40 px-4 py-2"
                  >
                    <X size={16} className="mr-2" />
                    Upload New CV
                  </Button>
                </div>
              </div>
            </div>

            {/* Premium Chat Interface */}
            <div className="relative glass-effect dark:glass-effect-dark rounded-3xl p-0.5 shadow-medium overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-accent/5 to-primary/5 opacity-70"></div>
              <div className="relative bg-card dark:bg-card rounded-[calc(1.5rem-2px)] overflow-hidden z-10">
              
                {/* Modern Chat Header */}
                <div className="relative premium-gradient-blue p-6 border-b border-white/10">
                  <div className="absolute inset-0 bg-gradient-to-r from-white/5 to-transparent"></div>
                  <div className="relative flex items-center">
                    <div className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center mr-4">
                      <Send className="text-white h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-white">AI Career Consultant</h3>
                      <p className="text-white/80 text-sm">Enhancing your professional profile</p>
                    </div>
                  </div>
                </div>

                {/* Premium Messages Container */}
                <div className="h-[500px] overflow-y-auto p-6 custom-scrollbar bg-card/60 dark:bg-card/60 backdrop-blur-sm">
                  <div className="space-y-6" ref={messagesEndRef}>
                    {chatMessages.map((message, index) => (
                      <div
                        key={index}
                        className={`flex ${message.role === 'user' ? 'justify-end animate-fade-in-up' : 'justify-start animate-slide-in-left'}`}
                        style={{ animationDelay: `${index * 100}ms` }}
                      >
                        {message.role === 'assistant' && (
                          <div className="w-8 h-8 rounded-full premium-gradient-blue flex items-center justify-center flex-shrink-0 mr-3 mt-1 shadow-glow">
                            <Send className="h-4 w-4 text-white" />
                          </div>
                        )}
                        
                        <div
                          className={`max-w-md px-6 py-4 rounded-2xl ${
                            message.role === 'user'
                              ? 'premium-gradient-blue text-white shadow-glow'
                              : 'glass-effect dark:glass-effect-dark shadow-medium'
                          }`}
                        >
                          <p className={`leading-relaxed text-base ${message.role === 'user' ? 'text-white' : 'text-foreground dark:text-foreground'}`}>
                            {message.content}
                          </p>
                        </div>
                        
                        {message.role === 'user' && (
                          <div className="w-8 h-8 rounded-full bg-primary/20 dark:bg-primary/20 flex items-center justify-center flex-shrink-0 ml-3 mt-1">
                            <span className="text-primary dark:text-primary text-xs font-medium">You</span>
                          </div>
                        )}
                      </div>
                    ))}
                    
                    {isLoading && (
                      <div className="flex justify-start animate-fade-in-up">
                        <div className="w-8 h-8 rounded-full premium-gradient-blue flex items-center justify-center flex-shrink-0 mr-3 mt-1 shadow-glow">
                          <Send className="h-4 w-4 text-white" />
                        </div>
                        <div className="glass-effect dark:glass-effect-dark px-6 py-4 rounded-2xl shadow-medium">
                          <div className="flex items-center gap-3">
                            <div className="flex gap-1">
                              <div className="w-2 h-2 bg-primary rounded-full animate-pulse"></div>
                              <div className="w-2 h-2 bg-primary rounded-full animate-pulse animation-delay-150"></div>
                              <div className="w-2 h-2 bg-primary rounded-full animate-pulse animation-delay-300"></div>
                            </div>
                            <span className="text-muted-foreground text-sm">Analyzing your CV...</span>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Premium Input Area with Advanced Effects */}
                <div className="relative border-t border-white/10 p-6 bg-card/80 dark:bg-card/80 backdrop-blur-md">
                  {/* Premium Input Design */}
                  <div className="glass-effect dark:glass-effect-dark rounded-2xl p-1.5 shadow-medium overflow-hidden">
                    <div className="flex items-center bg-card dark:bg-card rounded-xl">
                      <Input
                        value={currentMessage}
                        onChange={(e) => setCurrentMessage(e.target.value)}
                        onKeyPress={handleKeyPress}
                        placeholder="How would you like to enhance your CV?"
                        className="flex-1 h-14 px-5 bg-transparent border-0 focus:ring-0 text-foreground dark:text-foreground placeholder:text-muted-foreground"
                        disabled={isLoading}
                      />
                      <div className="pr-3">
                        <Button
                          onClick={handleSendMessage}
                          disabled={!currentMessage.trim() || isLoading}
                          className="w-12 h-12 rounded-xl premium-gradient-blue text-white shadow-glow hover:shadow-glow-purple transition-all duration-300"
                        >
                          <Send size={18} />
                        </Button>
                      </div>
                    </div>
                  </div>
                  <div className="flex justify-between items-center mt-4 px-2">
                    <p className="text-xs text-muted-foreground">
                      Press Enter to send your message
                    </p>
                    <p className="text-xs flex items-center text-muted-foreground">
                      <span className="w-2 h-2 bg-primary rounded-full mr-2 animate-pulse"></span>
                      AI-powered analysis active
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
