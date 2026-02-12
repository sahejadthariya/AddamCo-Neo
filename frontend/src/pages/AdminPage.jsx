import React, { useState, useEffect } from 'react';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { ArrowLeft, Mail, Calendar } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const AdminPage = () => {
  const navigate = useNavigate();
  const [submissions, setSubmissions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchSubmissions();
  }, []);

  const fetchSubmissions = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${API}/contact`);
      setSubmissions(response.data);
    } catch (err) {
      console.error('Error fetching submissions:', err);
      setError('Failed to load contact submissions');
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getServiceLabel = (service) => {
    const labels = {
      'brand': 'Brand Development',
      'content': 'Content Engine',
      'aistudio': 'AI Studio Production',
      'other': 'Other'
    };
    return labels[service] || service;
  };

  return (
    <div className="min-h-screen bg-[#8B00FF] text-white border-8 border-black">
      <header className="container mx-auto px-4 md:px-6 py-4 md:py-6 border-b-4 md:border-b-8 border-black">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl md:text-3xl font-black tracking-tight">ADMIN DASHBOARD</h1>
          <Button 
            onClick={() => navigate('/')}
            className="bg-[#CCFF00] text-black hover:bg-[#CCFF00] font-black border-3 md:border-4 border-black transition-all duration-150 hover:translate-x-1 hover:translate-y-1 uppercase text-sm"
            style={{ boxShadow: '4px 4px 0px black' }}
          >
            <ArrowLeft className="mr-2" size={16} strokeWidth={3} /> Back to Home
          </Button>
        </div>
      </header>

      <section className="container mx-auto px-4 md:px-6 py-8 md:py-12">
        <div className="mb-8">
          <h2 className="text-3xl md:text-5xl font-black mb-4 tracking-tighter">
            CONTACT <span className="text-[#CCFF00]">SUBMISSIONS</span>
          </h2>
          <p className="text-base md:text-lg font-bold">
            Total Submissions: <span className="text-[#CCFF00] text-xl md:text-2xl">{submissions.length}</span>
          </p>
        </div>

        {loading ? (
          <Card className="bg-white text-black p-8 border-4 border-black" style={{ boxShadow: '6px 6px 0px black' }}>
            <p className="text-center font-black text-xl">LOADING...</p>
          </Card>
        ) : error ? (
          <Card className="bg-red-500 text-white p-8 border-4 border-black" style={{ boxShadow: '6px 6px 0px black' }}>
            <p className="text-center font-black text-xl">{error}</p>
          </Card>
        ) : submissions.length === 0 ? (
          <Card className="bg-white text-black p-8 border-4 border-black" style={{ boxShadow: '6px 6px 0px black' }}>
            <p className="text-center font-black text-xl">NO SUBMISSIONS YET</p>
          </Card>
        ) : (
          <div className="grid grid-cols-1 gap-6">
            {submissions.map((submission) => (
              <Card 
                key={submission.id} 
                className="bg-white text-black p-6 md:p-8 border-4 border-black transition-all duration-150 hover:translate-x-2 hover:translate-y-2" 
                style={{ boxShadow: '6px 6px 0px black' }}
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <div className="bg-[#CCFF00] w-8 h-8 border-3 border-black flex items-center justify-center">
                        <Mail size={16} className="text-black" strokeWidth={3} />
                      </div>
                      <span className="font-black text-sm uppercase">Contact Info</span>
                    </div>
                    <p className="font-bold text-lg mb-1">{submission.name}</p>
                    <p className="font-bold text-sm text-gray-700 break-all">{submission.email}</p>
                  </div>
                  
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <div className="bg-[#CCFF00] w-8 h-8 border-3 border-black flex items-center justify-center">
                        <Calendar size={16} className="text-black" strokeWidth={3} />
                      </div>
                      <span className="font-black text-sm uppercase">Details</span>
                    </div>
                    <p className="font-bold text-sm mb-1">
                      Service: <span className="text-[#8B00FF]">{getServiceLabel(submission.service)}</span>
                    </p>
                    <p className="font-bold text-xs text-gray-600">{formatDate(submission.timestamp)}</p>
                  </div>
                </div>
                
                <div className="border-t-3 border-black pt-4">
                  <p className="font-black text-sm uppercase mb-2">Message</p>
                  <p className="font-bold text-base bg-[#CCFF00] p-4 border-3 border-black" style={{ boxShadow: '3px 3px 0px black' }}>
                    {submission.message}
                  </p>
                </div>
              </Card>
            ))}
          </div>
        )}
      </section>

      <footer className="container mx-auto px-4 md:px-6 py-8 border-t-4 md:border-t-8 border-black">
        <div className="text-center">
          <p className="font-bold uppercase text-sm">© 2025 ADDAMCO. ADMIN DASHBOARD</p>
        </div>
      </footer>
    </div>
  );
};

export default AdminPage;
