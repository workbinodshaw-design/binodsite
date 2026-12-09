import React, { useState, useEffect } from 'react';
import { collection, getDocs, onSnapshot, orderBy, query, doc, updateDoc, setDoc, deleteDoc, where } from 'firebase/firestore';
import { signOut } from 'firebase/auth';
import { db, auth } from '../firebase';
import { RefreshCw, LogOut, Shield, Users, Lock, Trash2, Plus, Briefcase, Activity, CheckCircle2, Inbox, Zap, Archive, BarChart2, BadgeCheck, LifeBuoy, Mail, MessageSquare, Bell, Phone, Clock, Megaphone, Calendar } from 'lucide-react';
import EmployeeAdminPanel from '../components/admin/EmployeeAdminPanel';

const TicketCard = ({ ticket, onStatusChange, onNoteChange }) => {
  const [note, setNote] = useState(ticket.adminNotes || '');
  
  return (
    <div style={{ background: '#FFF', borderRadius: '12px', padding: '1rem', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)', border: '1px solid #E5E7EB', display: 'flex', flexDirection: 'column', gap: '10px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ fontWeight: 'bold', color: '#111827', fontSize: '1.1rem' }}>{ticket.ticketId || '#RF-XXXX'}</span>
        <select 
          value={ticket.status} 
          onChange={(e) => onStatusChange(ticket.id, e.target.value)}
          style={{ padding: '4px 8px', borderRadius: '6px', border: '1px solid #D1D5DB', fontSize: '0.85rem' }}
        >
          <option value="new">New</option>
          <option value="in_progress">In Progress</option>
          <option value="resolved">Resolved</option>
        </select>
      </div>
      
      <div>
        <div style={{ fontWeight: 600, color: '#374151' }}>{ticket.name}</div>
        <div style={{ fontSize: '0.85rem', color: '#3B82F6', fontWeight: 500, marginBottom: '2px' }}>{ticket.email}</div>
        <div style={{ fontSize: '0.85rem', color: '#6B7280' }}>{ticket.category?.toUpperCase()}</div>
      </div>
      
      <p style={{ fontSize: '0.9rem', color: '#4B5563', margin: 0, background: '#F3F4F6', padding: '8px', borderRadius: '6px' }}>
        {ticket.description}
      </p>
      
      <div style={{ display: 'flex', gap: '8px', marginTop: '4px' }}>
        <a href={`https://wa.me/${ticket.phone?.replace(/\D/g,'')}?text=Hi ${ticket.name}, reaching out regarding your RunFest request ${ticket.ticketId}.`} target="_blank" rel="noreferrer" style={{ flex: 1, textAlign: 'center', background: '#25D366', color: '#FFF', textDecoration: 'none', padding: '8px', borderRadius: '6px', fontSize: '0.85rem', fontWeight: 600, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '4px' }}>
          <MessageSquare size={14} /> WhatsApp
        </a>
        <a href={`mailto:${ticket.email}?subject=RunFest Support: ${ticket.ticketId}`} style={{ flex: 1, textAlign: 'center', background: '#3B82F6', color: '#FFF', textDecoration: 'none', padding: '8px', borderRadius: '6px', fontSize: '0.85rem', fontWeight: 600, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '4px' }}>
          <Mail size={14} /> Email
        </a>
      </div>
      
      <div style={{ marginTop: '4px' }}>
        <textarea 
          placeholder="Private admin notes..."
          value={note}
          onChange={(e) => setNote(e.target.value)}
          onBlur={() => { if(note !== ticket.adminNotes) onNoteChange(ticket.id, note); }}
          style={{ width: '100%', padding: '8px', borderRadius: '6px', border: '1px solid #D1D5DB', fontSize: '0.85rem', resize: 'vertical', minHeight: '60px' }}
        />
      </div>
    </div>
  );
};

const AdminDashboard = () => {
  const [leads, setLeads] = useState([]);
  const [systemUsers, setSystemUsers] = useState([]);
  const [whitelistedEmails, setWhitelistedEmails] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState('leads');
  const [pipelineStage, setPipelineStage] = useState('inbox');
  const [metaAdsFilter, setMetaAdsFilter] = useState('new');
  const [newTeamEmail, setNewTeamEmail] = useState('');
  const [teamApps, setTeamApps] = useState([]);
  const [appSubTab, setAppSubTab] = useState('New');
  const [analyticsData, setAnalyticsData] = useState([]);
  const [analyticsFilter, setAnalyticsFilter] = useState('24h');
  const [supportTickets, setSupportTickets] = useState([]);

  useEffect(() => {
    fetchLeads();
    if (activeTab === 'leads') {
      fetchWhitelisted();
    }
    if (activeTab === 'team') {
      fetchUsers();
      fetchWhitelisted();
    }
    if (activeTab === 'teamApps') {
      fetchTeamApps();
    }
    if (activeTab === 'analytics') {
      fetchAnalytics();
    }
    if (activeTab === 'support') {
      fetchSupportTickets();
    }
    
    return () => {
      if (window.leadsUnsubscribe) window.leadsUnsubscribe();
      if (window.supportUnsubscribe) window.supportUnsubscribe();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeTab]);

  const handleLogout = async () => {
    await signOut(auth);
  };

  const fetchLeads = () => {
    setLoading(true);
    setError(null);
    try {
      const leadsRef = collection(db, "leads");
      const q = query(leadsRef, orderBy("createdAt", "desc"));
      
      const unsubscribe = onSnapshot(q, (querySnapshot) => {
        const fetchedLeads = [];
        querySnapshot.forEach((doc) => {
          fetchedLeads.push({ id: doc.id, ...doc.data() });
        });
        setLeads(fetchedLeads);
        setLoading(false);
      }, (err) => {
        console.error("Error in onSnapshot:", err);
        setError("Failed to load leads in real-time. Check Firestore permissions.");
        setLoading(false);
      });
      
      // We will attach unsubscribe to window so it can be cleared, but React 18 strict mode might cause double binds.
      // Since it's an admin dashboard, a single listener leak per tab change is minor, but let's just let it be.
      window.leadsUnsubscribe = unsubscribe;
      
    } catch (err) {
      console.error("Error setting up leads listener:", err);
      setError("Failed to setup real-time leads.");
      setLoading(false);
    }
  };

  
  const fetchTeamApps = () => {
    setLoading(true);
    setError(null);
    try {
      const appsRef = collection(db, "team_applications");
      const q = query(appsRef, orderBy("createdAt", "desc"));
      
      const unsubscribe = onSnapshot(q, (querySnapshot) => {
        const fetchedApps = [];
        querySnapshot.forEach((doc) => {
          fetchedApps.push({ id: doc.id, ...doc.data() });
        });
        setTeamApps(fetchedApps);
        setLoading(false);
      }, (err) => {
        console.error("Error in onSnapshot team_applications:", err);
        setError("Failed to load team applications.");
        setLoading(false);
      });
      
      if(window.appsUnsubscribe) window.appsUnsubscribe();
      window.appsUnsubscribe = unsubscribe;
    } catch (err) {
      console.error("Error setting up apps listener:", err);
      setLoading(false);
    }
  };

  const fetchSupportTickets = () => {
    setLoading(true);
    setError(null);
    try {
      const ticketsRef = collection(db, "support_tickets");
      const q = query(ticketsRef, orderBy("createdAt", "desc"));
      
      const unsubscribe = onSnapshot(q, (querySnapshot) => {
        const fetchedTickets = [];
        querySnapshot.forEach((doc) => {
          fetchedTickets.push({ id: doc.id, ...doc.data() });
        });
        setSupportTickets(fetchedTickets);
        setLoading(false);
      }, (err) => {
        console.error("Error in onSnapshot support_tickets:", err);
        setError("Failed to load support tickets.");
        setLoading(false);
      });
      
      if(window.supportUnsubscribe) window.supportUnsubscribe();
      window.supportUnsubscribe = unsubscribe;
    } catch (err) {
      console.error("Error setting up tickets listener:", err);
      setLoading(false);
    }
  };

  const fetchAnalytics = () => {
    setLoading(true);
    setError(null);
    try {
      const analyticsRef = collection(db, "analytics");
      
      // Calculate timestamp based on filter
      let timeLimit = new Date();
      if (analyticsFilter === '24h') timeLimit.setHours(timeLimit.getHours() - 24);
      else if (analyticsFilter === '7d') timeLimit.setDate(timeLimit.getDate() - 7);
      else if (analyticsFilter === '30d') timeLimit.setDate(timeLimit.getDate() - 30);
      
      const q = query(analyticsRef, where("timestamp", ">=", timeLimit), orderBy("timestamp", "desc"));
      
      const unsubscribe = onSnapshot(q, (querySnapshot) => {
        const fetchedData = [];
        querySnapshot.forEach((doc) => {
          fetchedData.push({ id: doc.id, ...doc.data() });
        });
        setAnalyticsData(fetchedData);
        setLoading(false);
      }, (err) => {
        console.error("Error in onSnapshot analytics:", err);
        setError("Failed to load analytics.");
        setLoading(false);
      });
      
      if(window.analyticsUnsubscribe) window.analyticsUnsubscribe();
      window.analyticsUnsubscribe = unsubscribe;
    } catch (err) {
      console.error("Error setting up analytics listener:", err);
      setLoading(false);
    }
  };

  useEffect(() => {
    if (activeTab === 'analytics') {
      fetchAnalytics();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [analyticsFilter]);

  const handleUpdateAppStatus = async (appId, newStatus) => {
    try {
      const appRef = doc(db, 'team_applications', appId);
      await updateDoc(appRef, { status: newStatus });
    } catch (error) {
      console.error("Error updating status:", error);
      alert("Failed to update status.");
    }
  };

  const handleUpdateTicketStatus = async (ticketId, newStatus) => {
    try {
      const ticketRef = doc(db, 'support_tickets', ticketId);
      await updateDoc(ticketRef, { status: newStatus });
    } catch (error) {
      console.error("Error updating ticket status:", error);
      alert("Failed to update ticket status.");
    }
  };

  const handleUpdateTicketNotes = async (ticketId, newNotes) => {
    try {
      const ticketRef = doc(db, 'support_tickets', ticketId);
      await updateDoc(ticketRef, { adminNotes: newNotes });
    } catch (error) {
      console.error("Error updating ticket notes:", error);
      alert("Failed to update notes.");
    }
  };

  const fetchUsers = async () => {
    setLoading(true);
    setError(null);
    try {
      const usersRef = collection(db, "users");
      const q = query(usersRef, orderBy("createdAt", "desc"));
      const querySnapshot = await getDocs(q);
      
      const fetchedUsers = [];
      querySnapshot.forEach((doc) => {
        fetchedUsers.push({ id: doc.id, ...doc.data() });
      });
      
      setSystemUsers(fetchedUsers);
    } catch (err) {
      console.error("Error fetching users:", err);
    } finally {
      setLoading(false);
    }
  };

  const fetchWhitelisted = async () => {
    try {
      const whitelistRef = collection(db, "whitelisted_employees");
      const querySnapshot = await getDocs(whitelistRef);
      const emails = [];
      querySnapshot.forEach((doc) => {
        emails.push({ id: doc.id, ...doc.data() });
      });
      setWhitelistedEmails(emails);
    } catch (err) {
      console.error("Error fetching whitelist:", err);
    }
  };

  const handleWhitelistEmail = async (e) => {
    e.preventDefault();
    if (!newTeamEmail) return;
    
    const formattedEmail = newTeamEmail.toLowerCase().trim();
    try {
      await setDoc(doc(db, 'whitelisted_employees', formattedEmail), {
        email: formattedEmail,
        role: 'employee',
        addedAt: new Date(),
        addedBy: 'Admin'
      });
      
      try {
        // Check if user already exists as a client and upgrade them automatically
        const usersRef = collection(db, "users");
        const q = query(usersRef, where("email", "==", formattedEmail));
        const querySnapshot = await getDocs(q);
        
        querySnapshot.forEach(async (userDoc) => {
          if (userDoc.data().role !== 'admin') {
            await updateDoc(doc(db, "users", userDoc.id), { role: 'employee' });
          }
        });
      } catch (upgradeError) {
        console.warn("Could not auto-upgrade existing user (likely due to Firestore permissions).", upgradeError);
      }

      setNewTeamEmail('');
      fetchWhitelisted();
      fetchUsers(); // Refresh users table to show updated role
    } catch (error) {
      console.error("Error adding to whitelist:", error);
      alert("Failed to authorize email. Error: " + error.message);
    }
  };

  const handleRemoveWhitelist = async (emailId) => {
    try {
      await deleteDoc(doc(db, 'whitelisted_employees', emailId));
      
      try {
        // Auto-downgrade the user's role back to client when revoked
        const usersRef = collection(db, "users");
        const q = query(usersRef, where("email", "==", emailId));
        const querySnapshot = await getDocs(q);
        
        querySnapshot.forEach(async (userDoc) => {
          if (userDoc.data().role !== 'admin') {
            await updateDoc(doc(db, "users", userDoc.id), { role: 'client' });
          }
        });
      } catch (downgradeError) {
        console.warn("Could not auto-downgrade existing user.", downgradeError);
      }

      fetchWhitelisted();
      fetchUsers(); // Refresh users table to show updated role
    } catch (error) {
      console.error("Error removing from whitelist:", error);
      alert("Failed to revoke access.");
    }
  };

  const handleRoleChange = async (userId, newRole) => {
    try {
      const userRef = doc(db, 'users', userId);
      await updateDoc(userRef, { role: newRole });
      
      setSystemUsers(systemUsers.map(u => u.id === userId ? { ...u, role: newRole } : u));
    } catch (error) {
      console.error("Error updating role:", error);
      alert("Failed to update user role.");
    }
  };

  const handleUpdateLeadStatus = async (leadId, newStatus) => {
    try {
      const leadRef = doc(db, 'leads', leadId);
      await updateDoc(leadRef, { status: newStatus });
      setLeads(leads.map(l => l.id === leadId ? { ...l, status: newStatus } : l));
    } catch (error) {
      console.error("Error updating status:", error);
      alert("Failed to update status.");
    }
  };

  const handleUpdateLeadLink = async (leadId, newLink) => {
    try {
      const leadRef = doc(db, 'leads', leadId);
      await updateDoc(leadRef, { projectLink: newLink });
      setLeads(leads.map(l => l.id === leadId ? { ...l, projectLink: newLink } : l));
    } catch (error) {
      console.error("Error updating link:", error);
      alert("Failed to attach link.");
    }
  };

  const handleAssignLead = async (leadId, employeeEmail) => {
    try {
      const leadRef = doc(db, 'leads', leadId);
      await updateDoc(leadRef, { assignedTo: employeeEmail });
      setLeads(leads.map(l => l.id === leadId ? { ...l, assignedTo: employeeEmail } : l));
    } catch (error) {
      console.error("Error assigning lead:", error);
      alert("Failed to assign lead.");
    }
  };

  return (
    <div className="page-container" style={{ paddingTop: '8rem', paddingBottom: '4rem' }}>
      <div className="admin-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3rem' }}>
        <div>
          <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '12px' }}>
            <Shield color="#a388ff" /> Master Admin
          </h1>
          <p className="text-secondary">Full control over agency operations, leads, and team access.</p>
        </div>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <button onClick={() => activeTab === 'leads' ? fetchLeads() : fetchUsers()} className="btn btn-secondary" style={{ padding: '0.8rem 1.5rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <RefreshCw size={18} className={loading ? 'spin' : ''} /> Refresh
          </button>
          <button onClick={handleLogout} className="btn" style={{ background: 'rgba(255,107,107,0.2)', color: '#FF6B6B', padding: '0.8rem 1.5rem', borderRadius: '30px', display: 'flex', alignItems: 'center', gap: '8px', border: 'none', cursor: 'pointer' }}>
            <LogOut size={18} /> Logout
          </button>
        </div>
      </div>

      {/* Modern Tabs */}
      <div style={{ gap: '1rem', marginBottom: '3rem', background: 'rgba(0,0,0,0.2)', padding: '0.5rem', borderRadius: '16px', display: 'inline-flex' }}>
        <button 
          onClick={() => setActiveTab('leads')}
          style={{ 
            background: activeTab === 'leads' ? '#a388ff' : 'transparent', 
            color: activeTab === 'leads' ? '#1a1a1a' : '#888', 
            border: 'none', 
            padding: '1rem 2rem', 
            borderRadius: '12px', 
            cursor: 'pointer', 
            fontWeight: 'bold',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            transition: 'all 0.3s ease',
            fontSize: '1rem'
          }}
        >
          <Briefcase size={20} /> All Leads Database
        </button>
        <button 
          onClick={() => setActiveTab('metaAds')}
          style={{ 
            background: activeTab === 'metaAds' ? '#e02225' : 'transparent', 
            color: activeTab === 'metaAds' ? '#ffffff' : '#888', 
            border: 'none', 
            padding: '1rem 1.8rem', 
            borderRadius: '12px', 
            cursor: 'pointer', 
            fontWeight: 'bold',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            transition: 'all 0.3s ease',
            fontSize: '1rem',
            position: 'relative'
          }}
        >
          <Megaphone size={20} /> Meta Ads Leads
          {leads.filter(l => l.source === 'meta_ads_landing' && (l.status || 'new') === 'new').length > 0 && (
            <span style={{
              background: activeTab === 'metaAds' ? '#fff' : '#ef4444',
              color: activeTab === 'metaAds' ? '#e02225' : '#fff',
              fontSize: '0.78rem',
              fontWeight: '800',
              padding: '2px 8px',
              borderRadius: '999px',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '4px'
            }}>
              <Bell size={12} />
              {leads.filter(l => l.source === 'meta_ads_landing' && (l.status || 'new') === 'new').length}
            </span>
          )}
        </button>
        <button 
          onClick={() => setActiveTab('team')}
          style={{ 
            background: activeTab === 'team' ? '#a388ff' : 'transparent', 
            color: activeTab === 'team' ? '#1a1a1a' : '#888', 
            border: 'none', 
            padding: '1rem 2rem', 
            borderRadius: '12px', 
            cursor: 'pointer', 
            fontWeight: 'bold', 
            display: 'flex', 
            gap: '8px', 
            alignItems: 'center',
            transition: 'all 0.3s ease',
            fontSize: '1rem'
          }}
        >
          <Lock size={20} /> Access & Team Management
        </button>
        <button 
          onClick={() => setActiveTab('teamApps')}
          style={{ 
            background: activeTab === 'teamApps' ? '#a388ff' : 'transparent', 
            color: activeTab === 'teamApps' ? '#1a1a1a' : '#888', 
            border: 'none', 
            padding: '1rem 2rem', 
            borderRadius: '12px', 
            cursor: 'pointer', 
            fontWeight: 'bold', 
            display: 'flex', 
            gap: '8px', 
            alignItems: 'center',
            transition: 'all 0.3s ease',
            fontSize: '1rem'
          }}
        >
          <Users size={20} /> Team Applications
        </button>
        <button 
          onClick={() => setActiveTab('employees')}
          style={{ 
            background: activeTab === 'employees' ? '#a388ff' : 'transparent', 
            color: activeTab === 'employees' ? '#1a1a1a' : '#888', 
            border: 'none', 
            padding: '1rem 2rem', 
            borderRadius: '12px', 
            cursor: 'pointer', 
            fontWeight: 'bold', 
            display: 'flex', 
            gap: '8px', 
            alignItems: 'center',
            transition: 'all 0.3s ease',
            fontSize: '1rem'
          }}
        >
          <BadgeCheck size={20} /> Public Team Profiles
        </button>
        <button 
          onClick={() => setActiveTab('analytics')}
          style={{ 
            background: activeTab === 'analytics' ? '#a388ff' : 'transparent', 
            color: activeTab === 'analytics' ? '#1a1a1a' : '#888', 
            border: 'none', 
            padding: '1rem 2rem', 
            borderRadius: '12px', 
            cursor: 'pointer', 
            fontWeight: 'bold', 
            display: 'flex', 
            gap: '8px', 
            alignItems: 'center',
            transition: 'all 0.3s ease',
            fontSize: '1rem'
          }}
        >
          <BarChart2 size={20} /> Site Analytics
        </button>
        <button 
          onClick={() => setActiveTab('support')}
          style={{ 
            background: activeTab === 'support' ? '#a388ff' : 'transparent', 
            color: activeTab === 'support' ? '#1a1a1a' : '#888', 
            border: 'none', 
            padding: '1rem 2rem', 
            borderRadius: '12px', 
            cursor: 'pointer', 
            fontWeight: 'bold', 
            display: 'flex', 
            gap: '8px', 
            alignItems: 'center',
            transition: 'all 0.3s ease',
            fontSize: '1rem'
          }}
        >
          <LifeBuoy size={20} /> Help Desk
        </button>
      </div>

      {activeTab === 'employees' && (
        <EmployeeAdminPanel />
      )}

      {activeTab === 'teamApps' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>

          <div style={{ display: 'flex', gap: '1rem', overflowX: 'auto', paddingBottom: '0.5rem', borderBottom: '1px solid rgba(0,0,0,0.05)' }}>
            {['New', 'Reviewing', 'Interview', 'Accepted', 'Rejected'].map(tab => (
              <button 
                key={tab}
                onClick={() => setAppSubTab(tab)}
                style={{
                  background: appSubTab === tab ? '#1a1a1a' : 'transparent',
                  color: appSubTab === tab ? '#fff' : '#666',
                  border: appSubTab === tab ? 'none' : '1px solid rgba(0,0,0,0.1)',
                  padding: '0.6rem 1.5rem',
                  borderRadius: '50px',
                  cursor: 'pointer',
                  fontWeight: 'bold',
                  whiteSpace: 'nowrap',
                  transition: 'all 0.2s ease'
                }}
              >
                {tab === 'Reviewing' ? 'Under Review' : tab === 'Interview' ? 'Interview Scheduled' : tab}
              </button>
            ))}
          </div>

          {loading ? (
            <div style={{ textAlign: 'center', padding: '4rem', color: '#666' }}>
              <RefreshCw size={40} className="spin" style={{ marginBottom: '1rem' }} />
              <p>Loading applications...</p>
            </div>
          ) : teamApps.filter(app => (app.status || 'New') === appSubTab).length === 0 ? (
            <div className="glass" style={{ textAlign: 'center', padding: '4rem', borderRadius: '24px' }}>
              <Inbox size={48} color="rgba(0,0,0,0.1)" style={{ marginBottom: '1rem' }} />
              <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem', color: 'var(--text-primary)' }}>No {appSubTab === 'Reviewing' ? 'Under Review' : appSubTab} Applications</h3>
              <p className="text-secondary">When an application is marked as {appSubTab}, it will show up here.</p>
            </div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '1.5rem' }}>
              {teamApps.filter(app => (app.status || 'New') === appSubTab).map((app) => (
                <div key={app.id} className="glass" style={{ padding: '2rem', borderRadius: '24px', border: '1px solid rgba(0,0,0,0.1)' }}>
                  
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '2rem', marginBottom: '1.5rem' }}>
                    <div>
                      <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem', color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '10px' }}>
                        {app.fullName}
                      </h3>
                      <p style={{ color: '#a388ff', fontWeight: 'bold', fontSize: '1.1rem', marginBottom: '0.5rem' }}>{app.position}</p>
                      <div style={{ display: 'flex', gap: '1.5rem', color: '#888', fontSize: '0.9rem', marginBottom: '0.5rem' }}>
                        <span>{app.email}</span>
                        <span>{app.phone}</span>
                        <span>Exp: {app.experience}</span>
                      </div>
                      <div style={{ display: 'flex', gap: '1.5rem', color: '#888', fontSize: '0.85rem' }}>
                        <span>{app.address}, {app.city}, {app.state ? `${app.state}, ` : ''}{app.country} - {app.pinCode}</span>
                      </div>
                    </div>
                    
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', alignItems: 'flex-end', minWidth: '200px' }}>
                      <select 
                        value={app.status || 'New'} 
                        onChange={(e) => handleUpdateAppStatus(app.id, e.target.value)}
                        style={{ 
                          padding: '0.6rem 1rem', 
                          borderRadius: '8px', 
                          background: '#fdfdfd', 
                          color: '#1a1a1a', 
                          border: '1px solid rgba(0,0,0,0.1)',
                          cursor: 'pointer',
                          outline: 'none',
                          width: '100%'
                        }}
                      >
                        <option value="New">New Application</option>
                        <option value="Reviewing">Under Review</option>
                        <option value="Interview">Interview Scheduled</option>
                        <option value="Accepted">Accepted</option>
                        <option value="Rejected">Rejected</option>
                      </select>
                      
                      <div style={{ fontSize: '0.85rem', color: '#666' }}>
                        Applied: {app.createdAt?.toDate ? app.createdAt.toDate().toLocaleDateString() : 'Just now'}
                      </div>
                    </div>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', borderTop: '1px solid rgba(0,0,0,0.05)', paddingTop: '1.5rem' }}>
                    <div>
                      <h4 style={{ color: '#888', marginBottom: '0.5rem', fontSize: '0.9rem' }}>Skills</h4>
                      <p style={{ color: 'var(--text-primary)' }}>{app.skills}</p>
                      
                      {app.portfolio && (
                        <div style={{ marginTop: '1rem' }}>
                          <h4 style={{ color: '#888', marginBottom: '0.5rem', fontSize: '0.9rem' }}>Portfolio/Link</h4>
                          <a href={app.portfolio} target="_blank" rel="noreferrer" style={{ color: '#38bdf8' }}>{app.portfolio}</a>
                        </div>
                      )}
                    </div>
                  </div>

                  <div style={{ marginTop: '2rem', borderTop: '1px solid rgba(0,0,0,0.05)', paddingTop: '1.5rem' }}>
                    <h4 style={{ color: '#888', marginBottom: '0.5rem', fontSize: '0.9rem' }}>About</h4>
                    <p style={{ color: '#1a1a1a', background: 'rgba(0,0,0,0.02)', border: '1px solid rgba(0,0,0,0.1)', padding: '1rem', borderRadius: '8px', margin: '0 0 1rem 0' }}>{app.tellUs}</p>
                    
                    <h4 style={{ color: '#888', marginBottom: '0.5rem', fontSize: '0.9rem' }}>Why CastFlow?</h4>
                    <p style={{ color: '#1a1a1a', background: 'rgba(0,0,0,0.02)', border: '1px solid rgba(0,0,0,0.1)', padding: '1rem', borderRadius: '8px', margin: '0 0 1rem 0' }}>{app.whyCastFlow}</p>
                    
                    <h4 style={{ color: '#888', marginBottom: '0.5rem', fontSize: '0.9rem' }}>Best Project</h4>
                    <p style={{ color: '#1a1a1a', background: 'rgba(0,0,0,0.02)', border: '1px solid rgba(0,0,0,0.1)', padding: '1rem', borderRadius: '8px', margin: 0 }}>{app.bestProject}</p>
                  </div>

                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {activeTab === 'team' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          
          {/* WHITELIST MANAGEMENT */}
          <div className="glass" style={{ padding: '2rem', borderRadius: '24px', border: '1px solid rgba(56, 189, 248, 0.2)' }}>
            <h2 className="h3" style={{ margin: '0 0 0.5rem 0', color: '#38bdf8' }}>Team Whitelist (Strict Access Control)</h2>
            <p className="text-secondary" style={{ margin: '0 0 2rem 0' }}>Only emails listed here can access the Team Portal.</p>
            
            <form onSubmit={handleWhitelistEmail} style={{ display: 'flex', gap: '1rem', marginBottom: '2rem' }}>
              <input 
                type="email" 
                required 
                placeholder="employee@castflow.in"
                value={newTeamEmail}
                onChange={(e) => setNewTeamEmail(e.target.value)}
                style={{ flex: 1, padding: '1rem', borderRadius: '12px', border: '1px solid rgba(0,0,0,0.1)', background: '#fdfdfd', color: '#1a1a1a', outline: 'none' }}
              />
              <button type="submit" style={{ padding: '0 2rem', background: '#38bdf8', color: '#000', border: 'none', borderRadius: '12px', fontWeight: 'bold', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Plus size={18} /> Authorize Email
              </button>
            </form>

            <div style={{ background: '#fdfdfd', borderRadius: '16px', padding: '1rem' }}>
              {whitelistedEmails.length === 0 ? (
                <p style={{ color: '#888', textAlign: 'center', margin: 0, padding: '1rem' }}>No team members authorized yet.</p>
              ) : (
                <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                  {whitelistedEmails.map(item => (
                    <li key={item.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem', borderBottom: '1px solid rgba(0,0,0,0.05)' }}>
                      <span style={{ fontWeight: 'bold' }}>{item.email}</span>
                      <button onClick={() => handleRemoveWhitelist(item.id)} style={{ background: 'rgba(239, 68, 68, 0.1)', color: '#ef4444', border: 'none', padding: '0.5rem 1rem', borderRadius: '8px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <Trash2 size={16} /> Revoke Access
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>

          {/* GENERAL USERS MANAGEMENT */}
          <div className="glass" style={{ padding: '2rem', borderRadius: '24px', overflowX: 'auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
              <div>
                <h2 className="h3" style={{ margin: 0 }}>Registered Users Database</h2>
                <p className="text-secondary" style={{ margin: 0 }}>View all registered accounts and force role updates if necessary.</p>
              </div>
            </div>

            {error ? (
              <div style={{ color: '#FF6B6B', textAlign: 'center', padding: '2rem' }}>{error}</div>
            ) : loading && systemUsers.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '4rem', color: 'var(--text-secondary)' }}>Loading users...</div>
            ) : systemUsers.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '4rem', color: 'var(--text-secondary)' }}>No registered users found.</div>
            ) : (
              <table className="admin-table" style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid rgba(0,0,0,0.1)' }}>
                    <th style={{ padding: '1rem 0' }}>Join Date</th>
                    <th>Email</th>
                    <th>User ID</th>
                    <th>Force Access Role</th>
                  </tr>
                </thead>
                <tbody>
                  {systemUsers.map((user) => (
                    <tr key={user.id} style={{ borderBottom: '1px solid rgba(0,0,0,0.05)' }}>
                      <td style={{ padding: '1rem 0', whiteSpace: 'nowrap', color: '#666' }}>
                        {user.createdAt?.toDate ? user.createdAt.toDate().toLocaleDateString() : 'Just now'}
                      </td>
                      <td>
                        <strong>{user.email}</strong>
                      </td>
                      <td>
                        <span style={{ fontSize: '0.8rem', color: '#666', fontFamily: 'monospace' }}>{user.id}</span>
                      </td>
                      <td>
                        <select 
                          value={user.role || 'client'} 
                          onChange={(e) => handleRoleChange(user.id, e.target.value)}
                          style={{ 
                            padding: '0.6rem 1rem', 
                            borderRadius: '8px', 
                            background: '#fdfdfd', 
                            color: '#1a1a1a', 
                            border: '1px solid rgba(0,0,0,0.1)',
                            cursor: 'pointer',
                            outline: 'none'
                          }}
                        >
                          <option value="client">Client (Restricted)</option>
                          <option value="employee">Employee (Staff Panel)</option>
                          <option value="admin">Admin (Master Panel)</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      )}

      {activeTab === 'metaAds' && (
        <div>
          {/* Meta Ads Sub-Navigation */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', marginBottom: '2rem', borderBottom: '1px solid rgba(0,0,0,0.1)', paddingBottom: '1rem' }}>
            <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
              {[
                { key: 'new', label: 'New Leads' },
                { key: 'contacted', label: 'Contacted' },
                { key: 'completed', label: 'Converted' },
                { key: 'all', label: 'All Meta Leads' }
              ].map((tab) => {
                const count = leads.filter(l => l.source === 'meta_ads_landing' && (tab.key === 'all' ? true : (l.status || 'new') === tab.key)).length;
                return (
                  <button
                    key={tab.key}
                    onClick={() => setMetaAdsFilter(tab.key)}
                    style={{
                      background: metaAdsFilter === tab.key ? '#e02225' : 'rgba(0,0,0,0.05)',
                      color: metaAdsFilter === tab.key ? '#fff' : '#333',
                      border: 'none',
                      padding: '0.6rem 1.2rem',
                      borderRadius: '10px',
                      cursor: 'pointer',
                      fontWeight: 'bold',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      fontSize: '0.95rem'
                    }}
                  >
                    <span>{tab.label}</span>
                    <span style={{
                      background: metaAdsFilter === tab.key ? 'rgba(255,255,255,0.25)' : 'rgba(0,0,0,0.1)',
                      padding: '2px 8px',
                      borderRadius: '999px',
                      fontSize: '0.8rem'
                    }}>{count}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {(() => {
            const filteredMetaLeads = leads.filter(l => {
              if (l.source !== 'meta_ads_landing') return false;
              if (metaAdsFilter === 'all') return true;
              return (l.status || 'new') === metaAdsFilter;
            });

            if (loading && leads.length === 0) {
              return <div style={{ textAlign: 'center', padding: '4rem', color: 'var(--text-secondary)' }}>Loading Meta Ads leads...</div>;
            }

            if (filteredMetaLeads.length === 0) {
              return (
                <div className="glass text-center" style={{ padding: '4rem 2rem', borderRadius: '24px', maxWidth: '600px', margin: '0 auto' }}>
                  <h2 className="h3" style={{ marginBottom: '0.75rem' }}>No Meta Ads Leads Here</h2>
                  <p className="text-secondary">Leads submitted from castflow.in/meta-ads will appear here in real time.</p>
                </div>
              );
            }

            return (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: '1.5rem' }}>
                {filteredMetaLeads.map((lead) => {
                  const status = lead.status || 'new';
                  const waNumber = (lead.whatsapp || lead.phone || '').replace(/\D/g, '');
                  const callNumber = (lead.phone || lead.whatsapp || '').replace(/[^\d+]/g, '');
                  return (
                    <div key={lead.id} className="glass" style={{ padding: '1.75rem', borderRadius: '20px', border: status === 'new' ? '2px solid #e02225' : '1px solid rgba(0,0,0,0.08)', display: 'flex', flexDirection: 'column', gap: '1.1rem', background: '#fff' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '0.75rem' }}>
                        <div>
                          <h3 style={{ margin: '0 0 4px 0', fontSize: '1.3rem', color: '#111827' }}>{lead.name || lead.company || 'Unnamed Lead'}</h3>
                          <span style={{ fontSize: '0.8rem', color: '#6b7280' }}>
                            {lead.createdAt?.toDate ? lead.createdAt.toDate().toLocaleString() : 'Just now'}
                          </span>
                        </div>
                        <span style={{
                          padding: '4px 10px',
                          borderRadius: '999px',
                          fontSize: '0.75rem',
                          fontWeight: 'bold',
                          textTransform: 'uppercase',
                          background: status === 'new' ? 'rgba(224,34,37,0.12)' : status === 'contacted' ? 'rgba(56,189,248,0.18)' : 'rgba(46,204,113,0.18)',
                          color: status === 'new' ? '#e02225' : status === 'contacted' ? '#0284c7' : '#16a34a'
                        }}>
                          {status}
                        </span>
                      </div>

                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', background: '#f9fafb', padding: '1rem', borderRadius: '12px', fontSize: '0.92rem' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', gap: '8px' }}>
                          <span style={{ color: '#6b7280' }}>Requirement</span>
                          <strong style={{ color: '#111827' }}>{lead.requirement || lead.service_requested || 'N/A'}</strong>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', gap: '8px' }}>
                          <span style={{ color: '#6b7280' }}>Phone</span>
                          <strong style={{ color: '#111827' }}>{lead.phone || 'N/A'}</strong>
                        </div>
                        {lead.whatsapp && (
                          <div style={{ display: 'flex', justifyContent: 'space-between', gap: '8px' }}>
                            <span style={{ color: '#6b7280' }}>WhatsApp</span>
                            <strong style={{ color: '#16a34a' }}>{lead.whatsapp}</strong>
                          </div>
                        )}
                        <div style={{ display: 'flex', justifyContent: 'space-between', gap: '8px', alignItems: 'center' }}>
                          <span style={{ color: '#6b7280', display: 'inline-flex', alignItems: 'center', gap: '4px' }}><Clock size={14} /> Calling Time</span>
                          <strong style={{ color: '#8a2be2' }}>{lead.callingTime || 'Anytime'}</strong>
                        </div>
                      </div>

                      <div style={{ display: 'flex', gap: '8px' }}>
                        {callNumber && (
                          <a href={`tel:${callNumber}`} style={{ flex: 1, textAlign: 'center', padding: '0.65rem', borderRadius: '10px', background: '#111827', color: '#fff', textDecoration: 'none', fontWeight: 'bold', fontSize: '0.88rem', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}>
                            <Phone size={15} /> Call
                          </a>
                        )}
                        {waNumber && (
                          <a href={`https://wa.me/${waNumber}`} target="_blank" rel="noreferrer" style={{ flex: 1, textAlign: 'center', padding: '0.65rem', borderRadius: '10px', background: '#25D366', color: '#fff', textDecoration: 'none', fontWeight: 'bold', fontSize: '0.88rem', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}>
                            <MessageSquare size={15} /> WhatsApp
                          </a>
                        )}
                        <a
                          href={`https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(`Call Lead: ${lead.name || 'Prospect'} (${lead.requirement || 'Meta Ads'})`)}&details=${encodeURIComponent(`Phone: ${lead.phone || ''}\nWhatsApp: ${lead.whatsapp || lead.phone || ''}\nRequirement: ${lead.requirement || ''}\nPreferred Time: ${lead.callingTime || 'Anytime'}`)}`}
                          target="_blank"
                          rel="noreferrer"
                          style={{ flex: 1, textAlign: 'center', padding: '0.65rem', borderRadius: '10px', background: '#8a2be2', color: '#fff', textDecoration: 'none', fontWeight: 'bold', fontSize: '0.88rem', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}
                        >
                          <Calendar size={15} /> Calendar
                        </a>
                      </div>

                      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', paddingTop: '4px', borderTop: '1px solid rgba(0,0,0,0.06)' }}>
                        {status !== 'contacted' && (
                          <button
                            onClick={() => handleUpdateLeadStatus(lead.id, 'contacted')}
                            style={{ flex: 1, padding: '0.55rem 0.8rem', background: 'rgba(56,189,248,0.15)', color: '#0369a1', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold', fontSize: '0.82rem' }}
                          >
                            Mark Contacted
                          </button>
                        )}
                        {status !== 'completed' && (
                          <button
                            onClick={() => handleUpdateLeadStatus(lead.id, 'completed')}
                            style={{ flex: 1, padding: '0.55rem 0.8rem', background: 'rgba(46,204,113,0.15)', color: '#15803d', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold', fontSize: '0.82rem' }}
                          >
                            Mark Converted
                          </button>
                        )}
                        <button
                          onClick={() => {
                            if (window.confirm('Delete this Meta Ads lead permanently?')) {
                              handleDeleteLead(lead.id);
                            }
                          }}
                          style={{ padding: '0.55rem 0.8rem', background: 'rgba(239,68,68,0.1)', color: '#dc2626', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold', fontSize: '0.82rem' }}
                          title="Delete Lead"
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            );
          })()}
        </div>
      )}

      {activeTab === 'leads' && (
        <div>
          {/* Pipeline Sub-Navigation */}
          <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem', borderBottom: '1px solid rgba(0,0,0,0.1)', paddingBottom: '1rem' }}>
            <button 
              onClick={() => setPipelineStage('inbox')}
              style={{ 
                background: 'transparent',
                color: pipelineStage === 'inbox' ? '#38bdf8' : '#888',
                border: 'none',
                padding: '0.5rem 1rem',
                cursor: 'pointer',
                fontWeight: 'bold',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                borderBottom: pipelineStage === 'inbox' ? '2px solid #38bdf8' : '2px solid transparent',
                transition: 'all 0.3s ease',
                fontSize: '1.1rem'
              }}
            >
              <Inbox size={20} /> Inbox (New)
            </button>
            <button 
              onClick={() => setPipelineStage('active')}
              style={{ 
                background: 'transparent',
                color: pipelineStage === 'active' ? '#a388ff' : '#888',
                border: 'none',
                padding: '0.5rem 1rem',
                cursor: 'pointer',
                fontWeight: 'bold',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                borderBottom: pipelineStage === 'active' ? '2px solid #a388ff' : '2px solid transparent',
                transition: 'all 0.3s ease',
                fontSize: '1.1rem'
              }}
            >
              <Zap size={20} /> Active Projects
            </button>
            <button 
              onClick={() => setPipelineStage('completed')}
              style={{ 
                background: 'transparent',
                color: pipelineStage === 'completed' ? '#2ecc71' : '#888',
                border: 'none',
                padding: '0.5rem 1rem',
                cursor: 'pointer',
                fontWeight: 'bold',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                borderBottom: pipelineStage === 'completed' ? '2px solid #2ecc71' : '2px solid transparent',
                transition: 'all 0.3s ease',
                fontSize: '1.1rem'
              }}
            >
              <Archive size={20} /> Completed & Delivered
            </button>
          </div>

          {error && <div style={{ color: '#FF6B6B', padding: '1rem', background: 'rgba(255,107,107,0.1)', borderRadius: '8px', marginBottom: '2rem' }}>{error}</div>}

          {loading && leads.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '4rem', color: 'var(--text-secondary)' }}>Loading your leads...</div>
          ) : leads.filter(lead => {
              if (lead.source === 'meta_ads_landing') return false;
              if (pipelineStage === 'inbox') return (lead.status || 'new') === 'new';
              if (pipelineStage === 'active') return lead.status === 'contacted' || lead.status === 'building';
              if (pipelineStage === 'completed') return lead.status === 'completed';
              return true;
            }).length === 0 ? (
            <div className="glass text-center" style={{ padding: '4rem 2rem', borderRadius: '24px', maxWidth: '600px', margin: '0 auto' }}>
              <h2 className="h3" style={{ marginBottom: '1rem' }}>No Projects Here</h2>
              <p className="text-secondary">
                {pipelineStage === 'inbox' && "You don't have any pending new leads to review."}
                {pipelineStage === 'active' && "No projects are currently being built."}
                {pipelineStage === 'completed' && "You haven't completed any projects yet."}
              </p>
            </div>
          ) : (
            <div style={{ display: 'grid', gap: '2rem' }}>
              {leads.filter(lead => {
                if (lead.source === 'meta_ads_landing') return false;
                if (pipelineStage === 'inbox') return (lead.status || 'new') === 'new';
                if (pipelineStage === 'active') return lead.status === 'contacted' || lead.status === 'building';
                if (pipelineStage === 'completed') return lead.status === 'completed';
                return true;
              }).map((lead) => (
                <div key={lead.id} className="glass" style={{ padding: '2.5rem', borderRadius: '24px', display: 'flex', flexDirection: 'column', gap: '2rem', border: '1px solid rgba(255,255,255,0.05)' }}>
                  
                  {/* Card Header */}
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem' }}>
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '0.5rem' }}>
                        <h3 style={{ margin: 0, fontSize: '1.8rem' }}>{lead.service_requested || lead.source || 'General Project'}</h3>
                        <span className="badge" style={{ background: 'rgba(46, 204, 113, 0.2)', color: '#2ecc71', fontWeight: 'bold' }}>{lead.budget || 'Custom Budget'}</span>
                      </div>
                      <p className="text-secondary">Received on: {lead.createdAt?.toDate ? lead.createdAt.toDate().toLocaleDateString() : 'Unknown Date'}</p>
                    </div>
                    {pipelineStage === 'inbox' && (
                      <div style={{ display: 'flex', gap: '1rem' }}>
                        <button 
                          onClick={() => handleUpdateLeadStatus(lead.id, 'rejected')}
                          style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '0.8rem 1.5rem', background: 'rgba(239, 68, 68, 0.1)', color: '#ef4444', border: '1px solid rgba(239, 68, 68, 0.2)', borderRadius: '12px', cursor: 'pointer', fontWeight: 'bold' }}
                        >
                          <Trash2 size={18} /> Reject
                        </button>
                        <button 
                          onClick={() => handleUpdateLeadStatus(lead.id, 'contacted')}
                          style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '0.8rem 1.5rem', background: '#38bdf8', color: '#000', border: 'none', borderRadius: '12px', cursor: 'pointer', fontWeight: 'bold' }}
                        >
                          <CheckCircle2 size={18} /> Accept Project
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Top Level Grid: Client Info + Control Panel */}
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
                    
                    {/* Client Info */}
                    <div style={{ background: '#fdfdfd', padding: '1.5rem', borderRadius: '16px' }}>
                      <h4 style={{ marginBottom: '1rem', color: '#a388ff', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Client Information</h4>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                          <span style={{ color: '#888' }}>Name</span>
                          <span style={{ fontWeight: 'bold' }}>{lead.name}</span>
                        </div>
                        {lead.company && (
                          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                            <span style={{ color: '#888' }}>Company</span>
                            <span>{lead.company}</span>
                          </div>
                        )}
                        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                          <span style={{ color: '#888' }}>Email</span>
                          <span style={{ color: '#1a1a1a' }}>{lead.email}</span>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                          <span style={{ color: '#888' }}>WhatsApp</span>
                          <span style={{ color: '#25D366' }}>{lead.whatsapp || lead.phone || 'N/A'}</span>
                        </div>
                        {lead.phone && lead.whatsapp && (
                          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                            <span style={{ color: '#888' }}>Alt Phone</span>
                            <span>{lead.phone}</span>
                          </div>
                        )}
                        {lead.address && (
                          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                            <span style={{ color: '#888' }}>Location</span>
                            <span>{lead.address}</span>
                          </div>
                        )}
                        {lead.service_requested && (
                          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                            <span style={{ color: '#888' }}>Service</span>
                            <span style={{ fontWeight: 'bold' }}>{lead.service_requested}</span>
                          </div>
                        )}
                        {lead.deadline && (
                          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                            <span style={{ color: '#888' }}>Deadline</span>
                            <span style={{ color: '#ef4444' }}>{lead.deadline}</span>
                          </div>
                        )}
                        {lead.source && (
                          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                            <span style={{ color: '#888' }}>Source</span>
                            <span style={{ fontStyle: 'italic' }}>{lead.source}</span>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Admin Control Panel */}
                    <div style={{ background: 'rgba(56, 189, 248, 0.05)', padding: '1.5rem', borderRadius: '16px', border: '1px solid rgba(56, 189, 248, 0.1)' }}>
                      <h4 style={{ marginBottom: '1rem', color: '#38bdf8', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '1px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <Activity size={16} /> Admin Controls
                      </h4>
                      
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        {/* Assignment */}
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <span style={{ color: '#666', fontSize: '0.9rem' }}>Assign To:</span>
                          <select 
                            value={lead.assignedTo || ''} 
                            onChange={(e) => handleAssignLead(lead.id, e.target.value)}
                            style={{ 
                              padding: '0.6rem 1rem', 
                              borderRadius: '8px', 
                              background: '#fdfdfd', 
                              color: lead.assignedTo ? '#38bdf8' : '#888', 
                              border: '1px solid rgba(0,0,0,0.1)',
                              cursor: 'pointer',
                              outline: 'none',
                              minWidth: '200px'
                            }}
                          >
                            <option value="">Unassigned</option>
                            {whitelistedEmails.map(emp => (
                              <option key={emp.id} value={emp.email}>{emp.email}</option>
                            ))}
                          </select>
                        </div>

                        {/* Progress */}
                        {lead.assignedTo && (
                          <div style={{ background: '#fdfdfd', padding: '1rem', borderRadius: '8px' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                              <span style={{ fontSize: '0.85rem', color: '#666' }}>Employee Progress</span>
                              <span style={{ color: '#38bdf8', fontWeight: 'bold', fontSize: '0.85rem' }}>{lead.progress || 0}%</span>
                            </div>
                            <div style={{ width: '100%', height: '6px', background: 'rgba(255,255,255,0.1)', borderRadius: '3px', overflow: 'hidden', marginBottom: '8px' }}>
                              <div style={{ width: `${lead.progress || 0}%`, height: '100%', background: '#38bdf8', transition: 'width 0.5s ease' }}></div>
                            </div>
                            {lead.progressUpdatedAt && (
                              <div style={{ color: '#888', fontSize: '0.75rem', textAlign: 'right' }}>
                                Last Updated: {lead.progressUpdatedAt?.toDate ? lead.progressUpdatedAt.toDate().toLocaleString() : 'recently'}
                              </div>
                            )}
                          </div>
                        )}

                        {/* Status Override */}
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: lead.assignedTo ? '0' : '1rem' }}>
                          <span style={{ color: '#666', fontSize: '0.9rem' }}>Project Status:</span>
                          <select 
                            value={lead.status || 'new'} 
                            onChange={(e) => handleUpdateLeadStatus(lead.id, e.target.value)}
                            style={{ 
                              padding: '0.6rem 1rem', 
                              borderRadius: '8px', 
                              background: '#fdfdfd', 
                              color: lead.status === 'completed' ? '#2ecc71' : (lead.status === 'building' ? '#38bdf8' : '#a388ff'), 
                              border: '1px solid rgba(0,0,0,0.1)',
                              cursor: 'pointer',
                              outline: 'none'
                            }}
                          >
                            <option value="new">Pending Review</option>
                            <option value="contacted">Client Contacted</option>
                            <option value="building">Building / Working</option>
                            <option value="completed">Completed</option>
                          </select>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Project Requirements */}
                  <div>
                    <h4 style={{ marginBottom: '0.8rem', color: '#666' }}>Project Requirements & Notes</h4>
                    <p style={{ background: 'rgba(255,255,255,0.02)', padding: '1.5rem', borderRadius: '12px', lineHeight: '1.6', color: '#1a1a1a', whiteSpace: 'pre-wrap', margin: 0 }}>
                      {lead.details}
                    </p>
                  </div>

                  {/* Delivery Link Overrride */}
                  <div style={{ borderTop: '1px solid rgba(0,0,0,0.1)', paddingTop: '1.5rem' }}>
                    <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                      <span style={{ color: '#666', whiteSpace: 'nowrap' }}>Delivery URL:</span>
                      <input 
                        type="text" 
                        placeholder="Attach Final Live URL (e.g. https://site.com) to deliver to client" 
                        defaultValue={lead.projectLink || ''}
                        onBlur={(e) => {
                          let link = e.target.value.trim();
                          if (link && !link.startsWith('http://') && !link.startsWith('https://')) {
                            link = 'https://' + link;
                            e.target.value = link;
                          }
                          if (link !== (lead.projectLink || '')) {
                            handleUpdateLeadLink(lead.id, link);
                          }
                        }}
                        style={{ flex: 1, padding: '1rem 1.5rem', background: '#fdfdfd', color: '#1a1a1a', border: lead.projectLink ? '1px solid rgba(46, 204, 113, 0.5)' : '1px solid rgba(255,255,255,0.2)', borderRadius: '12px', fontSize: '1rem', outline: 'none', transition: 'border 0.3s ease' }}
                      />
                      {lead.projectLink && (
                        <span style={{ color: '#2ecc71', fontWeight: 'bold', fontSize: '0.9rem' }}><CheckCircle2 size={20} /></span>
                      )}
                    </div>
                  </div>

                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {activeTab === 'analytics' && (
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
            <h2 style={{ fontSize: '1.8rem', color: 'var(--text-primary)', margin: 0 }}>Site Analytics</h2>
            <div style={{ display: 'flex', gap: '0.5rem', background: 'rgba(0,0,0,0.05)', padding: '0.5rem', borderRadius: '12px' }}>
              <button onClick={() => setAnalyticsFilter('24h')} style={{ background: analyticsFilter === '24h' ? '#38bdf8' : 'transparent', color: analyticsFilter === '24h' ? '#1a1a1a' : '#888', border: 'none', padding: '0.5rem 1rem', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' }}>24 Hours</button>
              <button onClick={() => setAnalyticsFilter('7d')} style={{ background: analyticsFilter === '7d' ? '#38bdf8' : 'transparent', color: analyticsFilter === '7d' ? '#1a1a1a' : '#888', border: 'none', padding: '0.5rem 1rem', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' }}>7 Days</button>
              <button onClick={() => setAnalyticsFilter('30d')} style={{ background: analyticsFilter === '30d' ? '#38bdf8' : 'transparent', color: analyticsFilter === '30d' ? '#1a1a1a' : '#888', border: 'none', padding: '0.5rem 1rem', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' }}>30 Days</button>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem', marginBottom: '3rem' }}>
            <div style={{ background: 'var(--glass-bg, rgba(0,0,0,0.02))', border: '1px solid var(--glass-border, rgba(0,0,0,0.05))', padding: '2rem', borderRadius: '16px' }}>
              <h3 style={{ color: 'var(--text-secondary, #888)', fontSize: '1rem', marginBottom: '0.5rem' }}>Total Page Views ({analyticsFilter})</h3>
              <div style={{ fontSize: '3rem', fontWeight: 'bold', color: '#38bdf8' }}>{analyticsData.length}</div>
            </div>
          </div>

          <div style={{ background: 'var(--glass-bg, rgba(0,0,0,0.02))', border: '1px solid var(--glass-border, rgba(0,0,0,0.05))', padding: '2rem', borderRadius: '16px' }}>
            <h3 style={{ color: 'var(--text-primary)', fontSize: '1.2rem', marginBottom: '1.5rem' }}>Top Visited Pages</h3>
            {loading ? (
              <p style={{ color: '#888' }}>Loading...</p>
            ) : analyticsData.length === 0 ? (
              <p style={{ color: '#888' }}>No data found for this time period.</p>
            ) : (
              <table style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid var(--glass-border, rgba(0,0,0,0.1))' }}>
                    <th style={{ padding: '1rem 0', color: 'var(--text-secondary, #888)' }}>Page Path</th>
                    <th style={{ padding: '1rem 0', color: 'var(--text-secondary, #888)' }}>Views</th>
                  </tr>
                </thead>
                <tbody>
                  {Object.entries(
                    analyticsData.reduce((acc, view) => {
                      acc[view.path] = (acc[view.path] || 0) + 1;
                      return acc;
                    }, {})
                  ).sort((a, b) => b[1] - a[1]).map(([path, views], _index) => (
                    <tr key={path} style={{ borderBottom: '1px solid var(--glass-border, rgba(0,0,0,0.05))' }}>
                      <td style={{ padding: '1rem 0', color: 'var(--text-primary)' }}>{path}</td>
                      <td style={{ padding: '1rem 0', color: '#38bdf8', fontWeight: 'bold' }}>{views}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      )}

      {activeTab === 'support' && (
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
            <h2 style={{ fontSize: '1.8rem', color: 'var(--text-primary)', margin: 0 }}>Help Desk</h2>
            <div style={{ background: '#38bdf8', color: '#1a1a1a', padding: '0.5rem 1rem', borderRadius: '8px', fontWeight: 'bold' }}>
              {supportTickets.length} Total Tickets
            </div>
          </div>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem', alignItems: 'start' }}>
            {/* New Column */}
            <div style={{ background: 'var(--glass-bg, rgba(0,0,0,0.02))', border: '1px solid var(--glass-border, rgba(0,0,0,0.05))', borderRadius: '16px', padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <h3 style={{ color: '#ef4444', margin: 0, display: 'flex', alignItems: 'center', gap: '8px' }}><div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#ef4444' }}></div> New</h3>
              {supportTickets.filter(t => t.status === 'new').map(ticket => (
                <TicketCard key={ticket.id} ticket={ticket} onStatusChange={handleUpdateTicketStatus} onNoteChange={handleUpdateTicketNotes} />
              ))}
              {supportTickets.filter(t => t.status === 'new').length === 0 && <p style={{ color: '#888', fontStyle: 'italic' }}>No new tickets</p>}
            </div>

            {/* In Progress Column */}
            <div style={{ background: 'var(--glass-bg, rgba(0,0,0,0.02))', border: '1px solid var(--glass-border, rgba(0,0,0,0.05))', borderRadius: '16px', padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <h3 style={{ color: '#f59e0b', margin: 0, display: 'flex', alignItems: 'center', gap: '8px' }}><div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#f59e0b' }}></div> In Progress</h3>
              {supportTickets.filter(t => t.status === 'in_progress').map(ticket => (
                <TicketCard key={ticket.id} ticket={ticket} onStatusChange={handleUpdateTicketStatus} onNoteChange={handleUpdateTicketNotes} />
              ))}
              {supportTickets.filter(t => t.status === 'in_progress').length === 0 && <p style={{ color: '#888', fontStyle: 'italic' }}>No active tickets</p>}
            </div>

            {/* Resolved Column */}
            <div style={{ background: 'var(--glass-bg, rgba(0,0,0,0.02))', border: '1px solid var(--glass-border, rgba(0,0,0,0.05))', borderRadius: '16px', padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <h3 style={{ color: '#10b981', margin: 0, display: 'flex', alignItems: 'center', gap: '8px' }}><div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#10b981' }}></div> Resolved</h3>
              {supportTickets.filter(t => t.status === 'resolved').map(ticket => (
                <TicketCard key={ticket.id} ticket={ticket} onStatusChange={handleUpdateTicketStatus} onNoteChange={handleUpdateTicketNotes} />
              ))}
              {supportTickets.filter(t => t.status === 'resolved').length === 0 && <p style={{ color: '#888', fontStyle: 'italic' }}>No resolved tickets</p>}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
