import React from 'react';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { ArrowLeft, Video, TrendingUp, Share2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const ContentPage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#8B00FF] text-white border-8 border-black">
      <header className="container mx-auto px-6 py-6 border-b-8 border-black">
        <Button 
          onClick={() => navigate('/')}
          className="bg-[#CCFF00] text-black hover:bg-[#CCFF00] font-black border-4 border-black transition-all duration-150 hover:translate-x-1 hover:translate-y-1 uppercase"
          style={{ boxShadow: '6px 6px 0px black' }}
        >
          <ArrowLeft className="mr-2" size={20} strokeWidth={3} /> Back to Home
        </Button>
      </header>

      <section className="container mx-auto px-6 py-24">
        <div className="max-w-4xl mx-auto">
          <div className="inline-block bg-[#CCFF00] text-black px-6 py-3 border-4 border-black font-black text-sm mb-8 uppercase" style={{ boxShadow: '6px 6px 0px black' }}>
            • Content Engine
          </div>
          <h1 className="text-6xl md:text-8xl font-black mb-8 tracking-tighter">AI-DRIVEN <span className="bg-black text-[#CCFF00] px-4 border-4 border-[#CCFF00]">CONTENT</span></h1>
          <p className="text-2xl mb-12 font-bold bg-black p-6 border-4 border-[#CCFF00]" style={{ boxShadow: '8px 8px 0px #CCFF00' }}>
            AI-driven content creation and multi-channel distribution. Grow your brand across the channels that matter.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            <Card className="bg-white text-black p-8 border-6 border-black transition-all duration-150 hover:translate-x-2 hover:translate-y-2" style={{ boxShadow: '10px 10px 0px black' }}>
              <div className="bg-[#CCFF00] w-16 h-16 border-4 border-black flex items-center justify-center mb-6">
                <Video size={32} className="text-black" strokeWidth={3} />
              </div>
              <h3 className="text-2xl font-black mb-4 uppercase">YouTube Channels</h3>
              <p className="text-lg font-bold">Complete YouTube channel management with AI-powered content creation and optimization.</p>
            </Card>

            <Card className="bg-white text-black p-8 border-6 border-black transition-all duration-150 hover:translate-x-2 hover:translate-y-2" style={{ boxShadow: '10px 10px 0px black' }}>
              <div className="bg-[#CCFF00] w-16 h-16 border-4 border-black flex items-center justify-center mb-6">
                <TrendingUp size={32} className="text-black" strokeWidth={3} />
              </div>
              <h3 className="text-2xl font-black mb-4 uppercase">Content Strategy</h3>
              <p className="text-lg font-bold">Data-driven content strategies that align with your business goals and audience needs.</p>
            </Card>

            <Card className="bg-white text-black p-8 border-6 border-black transition-all duration-150 hover:translate-x-2 hover:translate-y-2" style={{ boxShadow: '10px 10px 0px black' }}>
              <div className="bg-[#CCFF00] w-16 h-16 border-4 border-black flex items-center justify-center mb-6">
                <Share2 size={32} className="text-black" strokeWidth={3} />
              </div>
              <h3 className="text-2xl font-black mb-4 uppercase">Multi-Channel</h3>
              <p className="text-lg font-bold">Automated distribution across social media platforms for maximum reach and engagement.</p>
            </Card>
          </div>

          <Button 
            onClick={() => navigate('/')}
            className="bg-[#CCFF00] text-black hover:bg-[#CCFF00] px-8 py-6 text-lg font-black border-4 border-black uppercase transition-all duration-150 hover:translate-x-1 hover:translate-y-1"
            style={{ boxShadow: '6px 6px 0px black' }}
          >
            Get Started
          </Button>
        </div>
      </section>
    </div>
  );
};

export default ContentPage;