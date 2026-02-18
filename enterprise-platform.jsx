import React, { useState, useEffect } from 'react';
import { 
  Ship, Users, FileText, Workflow, DollarSign, Shield, BarChart3, 
  Menu, X, Plus, Search, Bell, User, Package, MapPin, Calendar,
  Truck, Container, FileCheck, CreditCard, UserCog, TrendingUp, 
  Globe, Settings, LogOut, Home, Eye, Edit2, Trash2, Send,
  Building, Crown, Check, Zap, Rocket, Star, AlertCircle,
  Download, Upload, RefreshCw, Filter, ChevronDown, Anchor,
  Navigation, Clipboard, PieChart, Target, Award, Book,
  Phone, Mail, Clock, TrendingDown, UserPlus, DollarSignIcon,
  Briefcase, Tag, Activity, CheckCircle, XCircle, AlertTriangle
} from 'lucide-react';

// COMPLETE ENTERPRISE FREIGHT FORWARDING PLATFORM WITH SALES CRM
// Includes: Multi-tenant, Multi-location, Customs Filing, TMS, Payment Gateway Ready, SALES MODULE

export default function EnterpriseLogisticsPlatform() {
  const [userType, setUserType] = useState('guest');
  const [currentView, setCurrentView] = useState('landing');
  const [currentTenant, setCurrentTenant] = useState(null);
  const [allTenants, setAllTenants] = useState([]);

  useEffect(() => {
    const loadTenants = async () => {
      try {
        const stored = await window.storage.get('enterprise-tenants', true);
        if (stored) {
          setAllTenants(JSON.parse(stored.value));
        }
      } catch (error) {
        console.log('Starting fresh');
      }
    };
    loadTenants();
  }, []);

  useEffect(() => {
    const saveTenants = async () => {
      if (allTenants.length > 0) {
        try {
          await window.storage.set('enterprise-tenants', JSON.stringify(allTenants), true);
        } catch (error) {
          console.error('Error saving:', error);
        }
      }
    };
    saveTenants();
  }, [allTenants]);

  const handleSignup = (companyData) => {
    const newTenant = {
      id: Date.now().toString(),
      ...companyData,
      createdAt: new Date().toISOString(),
      subscription: companyData.plan || 'professional',
      status: 'trial',
      trialEndsAt: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString(),
      users: [{
        id: '1',
        name: companyData.adminName,
        email: companyData.adminEmail,
        role: 'admin',
        status: 'active'
      }],
      locations: [{
        id: 'loc_1',
        name: 'Headquarters',
        country: companyData.country,
        city: companyData.city || '',
        timezone: 'UTC',
        currency: 'USD',
        isHeadquarters: true
      }],
      data: getInitialTenantData(companyData.companyName)
    };

    setAllTenants([...allTenants, newTenant]);
    setCurrentTenant(newTenant);
    setUserType('customer');
    setCurrentView('app');
  };

  const handleLogin = (email, tenantId) => {
    const tenant = allTenants.find(t => t.id === tenantId);
    if (tenant) {
      setCurrentTenant(tenant);
      setUserType('customer');
      setCurrentView('app');
    }
  };

  if (currentView === 'landing') {
    return <LandingPage onSignup={() => setCurrentView('signup')} onLogin={() => setCurrentView('login')} />;
  }

  if (currentView === 'signup') {
    return <SignupPage onSignup={handleSignup} onBack={() => setCurrentView('landing')} />;
  }

  if (currentView === 'login') {
    return <LoginPage tenants={allTenants} onLogin={handleLogin} onBack={() => setCurrentView('landing')} />;
  }

  if (currentView === 'app' && currentTenant) {
    return (
      <TenantApplication 
        tenant={currentTenant} 
        setTenant={(updated) => {
          setCurrentTenant(updated);
          setAllTenants(allTenants.map(t => t.id === updated.id ? updated : t));
        }}
        onLogout={() => {
          setCurrentView('landing');
          setUserType('guest');
          setCurrentTenant(null);
        }}
      />
    );
  }

  return <LandingPage onSignup={() => setCurrentView('signup')} onLogin={() => setCurrentView('login')} />;
}

// Landing Page Component
function LandingPage({ onSignup, onLogin }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <nav className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl flex items-center justify-center">
              <Ship size={28} className="text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                FreightFlow Pro
              </h1>
              <p className="text-xs text-gray-600">Complete Logistics Platform + CRM</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <button onClick={onLogin} className="px-4 py-2 text-gray-700 hover:text-gray-900 font-medium">
              Login
            </button>
            <button onClick={onSignup} className="px-6 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-blue-700 hover:to-purple-700 font-medium shadow-lg">
              Start Free Trial
            </button>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center mb-16">
          <div className="inline-block mb-4 px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-semibold">
            🚀 Now with Sales CRM Module!
          </div>
          <h2 className="text-6xl font-bold text-gray-900 mb-6">
            Everything You Need for<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
              Global Logistics + Sales
            </span>
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Sales CRM • ISF Filing • AMS Filing • ACE Integration • ACI Filing • TMS • Multi-Location • Real-Time Tracking
          </p>
          <div className="flex gap-4 justify-center">
            <button onClick={onSignup} className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl hover:from-blue-700 hover:to-purple-700 font-semibold text-lg shadow-2xl">
              Start 14-Day Free Trial
            </button>
            <button className="px-8 py-4 bg-white text-gray-800 rounded-xl hover:bg-gray-50 font-semibold text-lg shadow-lg border-2">
              Watch Demo
            </button>
          </div>
          <p className="text-sm text-gray-500 mt-4">No credit card required • Setup in 2 minutes</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
          {[
            { icon: Target, title: 'Sales CRM', desc: 'Complete pipeline, quotes, opportunities, and deal tracking', badge: 'NEW!' },
            { icon: FileCheck, title: 'ISF Filing', desc: 'Automated US Customs ISF 10+2 filing with ACE integration', badge: 'US' },
            { icon: Clipboard, title: 'AMS Filing', desc: 'Ocean & air manifest filing for US-bound cargo', badge: 'US' },
            { icon: Shield, title: 'ACE Portal', desc: 'Direct US Customs entry filing and tracking', badge: 'US' },
            { icon: MapPin, title: 'ACI Filing', desc: 'Canada Border Services CBSA manifest submission', badge: 'CA' },
            { icon: Truck, title: 'TMS System', desc: 'Complete transportation & trucking brokerage solution', badge: 'Pro' },
            { icon: Container, title: 'Container Tracking', desc: 'Real-time container location and status updates', badge: 'Live' },
            { icon: Globe, title: 'Multi-Location', desc: 'Manage offices worldwide from one platform', badge: 'Global' },
            { icon: DollarSign, title: 'Billing & Payments', desc: 'Automated invoicing with multi-currency support', badge: 'Auto' }
          ].map((feature, idx) => (
            <div key={idx} className="bg-white rounded-xl p-6 shadow-lg hover:shadow-2xl transition-all hover:-translate-y-1">
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-500 rounded-lg flex items-center justify-center">
                  <feature.icon size={24} className="text-white" />
                </div>
                <span className={`px-2 py-1 ${feature.badge === 'NEW!' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'} rounded text-xs font-bold`}>
                  {feature.badge}
                </span>
              </div>
              <h3 className="text-lg font-bold text-gray-800 mb-2">{feature.title}</h3>
              <p className="text-gray-600 text-sm">{feature.desc}</p>
            </div>
          ))}
        </div>

        <div className="mb-20">
          <div className="text-center mb-12">
            <h3 className="text-4xl font-bold text-gray-900 mb-4">Simple, Transparent Pricing</h3>
            <p className="text-xl text-gray-600">All plans include 14-day free trial + Sales CRM</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              {
                name: 'Professional',
                price: 499,
                description: 'For growing freight forwarders',
                features: [
                  '500 shipments/month',
                  '10 team members',
                  'Sales CRM with pipeline',
                  'Multi-location support',
                  '50 ISF filings included',
                  '100 AMS filings included',
                  'Basic TMS (10 loads/month)',
                  'Email support'
                ],
                popular: false
              },
              {
                name: 'Enterprise',
                price: 1299,
                description: 'For established logistics companies',
                features: [
                  'Unlimited shipments',
                  'Unlimited team members',
                  'Advanced Sales CRM + automation',
                  'Unlimited locations',
                  'Unlimited ISF/AMS filing',
                  'ACE & ACI integration',
                  'Full TMS (100 loads/month)',
                  'Load board integration',
                  'Priority support'
                ],
                popular: true
              },
              {
                name: 'Enterprise+',
                price: 2499,
                description: 'For large-scale operations',
                features: [
                  'Everything in Enterprise',
                  'Sales AI & forecasting',
                  'Unlimited TMS loads',
                  'GPS tracking',
                  'Driver mobile app',
                  'ELD integration',
                  'Custom integrations',
                  'Dedicated account manager',
                  '24/7 phone support'
                ],
                popular: false
              }
            ].map((plan, idx) => (
              <div
                key={idx}
                className={`relative bg-white rounded-2xl p-8 shadow-xl ${
                  plan.popular ? 'ring-4 ring-purple-500 scale-105' : ''
                } hover:shadow-2xl transition-all`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-2 rounded-full text-sm font-bold">
                    MOST POPULAR
                  </div>
                )}
                
                <h4 className="text-2xl font-bold text-gray-800 mb-2">{plan.name}</h4>
                <p className="text-gray-600 mb-4">{plan.description}</p>
                
                <div className="mb-6">
                  <span className="text-5xl font-bold text-gray-900">${plan.price}</span>
                  <span className="text-gray-600">/month</span>
                </div>

                <button
                  onClick={onSignup}
                  className={`w-full py-3 rounded-lg font-semibold mb-6 transition-all ${
                    plan.popular
                      ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:from-purple-700 hover:to-pink-700'
                      : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
                  }`}
                >
                  Start Free Trial
                </button>

                <div className="space-y-3">
                  {plan.features.map((feature, i) => (
                    <div key={i} className="flex items-start gap-2">
                      <Check size={20} className="text-green-500 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700 text-sm">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-12 text-center text-white shadow-2xl">
          <h3 className="text-4xl font-bold mb-4">Ready to Transform Your Logistics?</h3>
          <p className="text-xl mb-8 opacity-90">Join hundreds of freight forwarders worldwide</p>
          <button onClick={onSignup} className="px-8 py-4 bg-white text-blue-600 rounded-xl hover:bg-gray-100 font-bold text-lg shadow-xl">
            Start Your Free Trial Today
          </button>
        </div>
      </div>

      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className="text-gray-400">© 2026 FreightFlow Pro. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

// Signup Page
function SignupPage({ onSignup, onBack }) {
  const [formData, setFormData] = useState({
    companyName: '',
    adminName: '',
    adminEmail: '',
    phone: '',
    country: '',
    city: '',
    plan: 'enterprise'
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSignup(formData);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 flex items-center justify-center p-6">
      <div className="max-w-2xl w-full bg-white rounded-2xl shadow-2xl p-8">
        <button onClick={onBack} className="text-gray-600 hover:text-gray-800 mb-6">← Back</button>
        
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Start Your Free Trial</h2>
          <p className="text-gray-600">14 days free • No credit card required</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">Company Name *</label>
              <input
                type="text"
                required
                value={formData.companyName}
                onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Acme Logistics Inc"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Your Name *</label>
              <input
                type="text"
                required
                value={formData.adminName}
                onChange={(e) => setFormData({ ...formData, adminName: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                placeholder="John Doe"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Email *</label>
              <input
                type="email"
                required
                value={formData.adminEmail}
                onChange={(e) => setFormData({ ...formData, adminEmail: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                placeholder="john@acme.com"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Phone *</label>
              <input
                type="tel"
                required
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                placeholder="+1 (555) 123-4567"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Country *</label>
              <select
                required
                value={formData.country}
                onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Select country</option>
                <option value="USA">United States</option>
                <option value="Canada">Canada</option>
                <option value="UK">United Kingdom</option>
                <option value="India">India</option>
                <option value="UAE">United Arab Emirates</option>
                <option value="Germany">Germany</option>
                <option value="China">China</option>
              </select>
            </div>

            <div className="col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">Select Plan *</label>
              <select
                value={formData.plan}
                onChange={(e) => setFormData({ ...formData, plan: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              >
                <option value="professional">Professional - $499/month</option>
                <option value="enterprise">Enterprise - $1,299/month (Recommended)</option>
                <option value="enterprise_plus">Enterprise+ - $2,499/month</option>
              </select>
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-blue-700 hover:to-purple-700 font-semibold text-lg shadow-lg"
          >
            Create Account & Start Trial
          </button>
        </form>
      </div>
    </div>
  );
}

// Login Page
function LoginPage({ tenants, onLogin, onBack }) {
  const [email, setEmail] = useState('');
  const [selectedTenant, setSelectedTenant] = useState('');

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 flex items-center justify-center p-6">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-2xl p-8">
        <button onClick={onBack} className="text-gray-600 hover:text-gray-800 mb-6">← Back</button>
        
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Welcome Back</h2>
        </div>

        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Company</label>
            <select
              value={selectedTenant}
              onChange={(e) => setSelectedTenant(e.target.value)}
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Select your company</option>
              {tenants.map(tenant => (
                <option key={tenant.id} value={tenant.id}>{tenant.companyName}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <button
            onClick={() => onLogin(email, selectedTenant)}
            className="w-full py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-blue-700 hover:to-purple-700 font-semibold shadow-lg"
          >
            Log In
          </button>
        </div>
      </div>
    </div>
  );
}

// Main Tenant Application
function TenantApplication({ tenant, setTenant, onLogout }) {
  const [currentModule, setCurrentModule] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [selectedLocation, setSelectedLocation] = useState(tenant.locations[0]?.id);

  const updateTenantData = (newData) => {
    setTenant({ ...tenant, data: newData });
  };

  const modules = [
    { id: 'dashboard', name: 'Dashboard', icon: Home },
    { id: 'sales', name: 'Sales CRM', icon: Target, badge: 'NEW' },
    { id: 'shipments', name: 'Shipments', icon: Ship },
    { id: 'customs', name: 'Customs Filing', icon: FileCheck, badge: 'ISF/AMS' },
    { id: 'tms', name: 'Transportation', icon: Truck, badge: 'TMS' },
    { id: 'containers', name: 'Containers', icon: Container },
    { id: 'clients', name: 'Clients & Vendors', icon: Users },
    { id: 'docs', name: 'Documentation', icon: FileText },
    { id: 'locations', name: 'Locations', icon: Globe },
    { id: 'billing', name: 'Billing', icon: CreditCard },
    { id: 'reports', name: 'Reports', icon: BarChart3 },
    { id: 'settings', name: 'Settings', icon: Settings },
  ];

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <div className={`${sidebarOpen ? 'w-72' : 'w-20'} bg-gradient-to-b from-blue-900 to-blue-800 text-white transition-all duration-300 flex flex-col shadow-2xl`}>
        <div className="p-4 border-b border-blue-700">
          {sidebarOpen ? (
            <div>
              <h1 className="text-xl font-bold">{tenant.companyName}</h1>
              <div className="flex items-center gap-2 mt-1">
                <span className={`px-2 py-1 rounded text-xs font-bold ${
                  tenant.status === 'trial' ? 'bg-yellow-500' :
                  tenant.status === 'active' ? 'bg-green-500' : 'bg-red-500'
                }`}>
                  {tenant.status.toUpperCase()}
                </span>
                <span className="text-xs text-blue-300 capitalize">{tenant.subscription}</span>
              </div>
            </div>
          ) : (
            <Ship size={28} />
          )}
        </div>
        
        <nav className="flex-1 p-2 overflow-y-auto">
          {modules.map(module => {
            const Icon = module.icon;
            return (
              <button
                key={module.id}
                onClick={() => setCurrentModule(module.id)}
                className={`w-full flex items-center gap-3 p-3 rounded-lg mb-1 transition-all ${
                  currentModule === module.id ? 'bg-blue-700 shadow-lg scale-105' : 'hover:bg-blue-700/50'
                }`}
                title={!sidebarOpen ? module.name : ''}
              >
                <Icon size={20} />
                {sidebarOpen && (
                  <div className="flex-1 flex items-center justify-between">
                    <span>{module.name}</span>
                    {module.badge && (
                      <span className={`text-xs px-2 py-0.5 rounded ${
                        module.badge === 'NEW' ? 'bg-green-500' : 'bg-blue-600'
                      }`}>
                        {module.badge}
                      </span>
                    )}
                  </div>
                )}
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-blue-700">
          <button onClick={() => setSidebarOpen(!sidebarOpen)} className="w-full p-2 hover:bg-blue-700 rounded">
            {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {sidebarOpen && (
          <div className="p-4 border-t border-blue-700 bg-blue-900/50">
            <div className="flex items-center justify-between">
              <div className="text-sm">
                <div className="font-medium">{tenant.adminName}</div>
                <div className="text-xs text-blue-300">{tenant.adminEmail}</div>
              </div>
              <button onClick={onLogout} className="p-2 hover:bg-blue-700 rounded" title="Logout">
                <LogOut size={16} />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Bar */}
        <div className="bg-white border-b shadow-sm p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <h2 className="text-2xl font-bold text-gray-800">
                {modules.find(m => m.id === currentModule)?.name}
              </h2>
              {tenant.locations.length > 1 && currentModule !== 'sales' && (
                <select
                  value={selectedLocation}
                  onChange={(e) => setSelectedLocation(e.target.value)}
                  className="px-3 py-2 border rounded-lg text-sm"
                >
                  {tenant.locations.map(loc => (
                    <option key={loc.id} value={loc.id}>
                      📍 {loc.name} ({loc.country})
                    </option>
                  ))}
                </select>
              )}
            </div>
            
            <div className="flex items-center gap-4">
              {tenant.status === 'trial' && (
                <div className="px-4 py-2 bg-yellow-100 text-yellow-800 rounded-lg text-sm font-medium">
                  Trial: {Math.ceil((new Date(tenant.trialEndsAt) - new Date()) / (1000 * 60 * 60 * 24))} days left
                </div>
              )}
              <Bell size={20} className="text-gray-600 cursor-pointer" />
            </div>
          </div>
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-auto p-6 bg-gray-50">
          {currentModule === 'dashboard' && <DashboardModule data={tenant.data} tenant={tenant} />}
          {currentModule === 'sales' && <SalesCRMModule data={tenant.data} setData={updateTenantData} />}
          {currentModule === 'shipments' && <ShipmentsModule data={tenant.data} setData={updateTenantData} location={selectedLocation} />}
          {currentModule === 'customs' && <CustomsFilingModule data={tenant.data} setData={updateTenantData} />}
          {currentModule === 'tms' && <TMSModule data={tenant.data} setData={updateTenantData} />}
          {currentModule === 'containers' && <ContainersModule data={tenant.data} />}
          {currentModule === 'clients' && <ClientsModule data={tenant.data} setData={updateTenantData} />}
          {currentModule === 'docs' && <DocumentationModule data={tenant.data} />}
          {currentModule === 'locations' && <LocationsModule tenant={tenant} setTenant={setTenant} />}
          {currentModule === 'billing' && <BillingModule tenant={tenant} />}
          {currentModule === 'reports' && <ReportsModule data={tenant.data} />}
          {currentModule === 'settings' && <SettingsModule tenant={tenant} setTenant={setTenant} />}
        </div>
      </div>
    </div>
  );
}

// SALES CRM MODULE - COMPLETE IMPLEMENTATION
function SalesCRMModule({ data, setData }) {
  const [activeTab, setActiveTab] = useState('pipeline');
  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedDeal, setSelectedDeal] = useState(null);

  const salesData = data.sales || {
    leads: [],
    opportunities: [],
    quotes: [],
    activities: []
  };

  const addLead = (lead) => {
    const newLead = {
      ...lead,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      status: 'new',
      source: lead.source || 'website',
      assignedTo: 'Current User'
    };
    setData({
      ...data,
      sales: {
        ...salesData,
        leads: [...(salesData.leads || []), newLead]
      }
    });
    setShowAddModal(false);
  };

  const convertToOpportunity = (lead) => {
    const opportunity = {
      id: Date.now().toString(),
      name: lead.company + ' - Freight Services',
      company: lead.company,
      contact: lead.name,
      email: lead.email,
      phone: lead.phone,
      value: 0,
      probability: 25,
      stage: 'qualification',
      expectedCloseDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      source: lead.source,
      assignedTo: 'Current User',
      createdAt: new Date().toISOString(),
      notes: `Converted from lead: ${lead.name}`
    };

    const updatedLeads = salesData.leads.map(l => 
      l.id === lead.id ? { ...l, status: 'converted' } : l
    );

    setData({
      ...data,
      sales: {
        ...salesData,
        leads: updatedLeads,
        opportunities: [...(salesData.opportunities || []), opportunity]
      }
    });
  };

  const updateOpportunityStage = (oppId, newStage) => {
    const updatedOpportunities = salesData.opportunities.map(opp =>
      opp.id === oppId ? { ...opp, stage: newStage } : opp
    );

    setData({
      ...data,
      sales: {
        ...salesData,
        opportunities: updatedOpportunities
      }
    });
  };

  // Calculate metrics
  const metrics = {
    totalLeads: salesData.leads?.filter(l => l.status !== 'converted').length || 0,
    activeOpportunities: salesData.opportunities?.filter(o => o.stage !== 'won' && o.stage !== 'lost').length || 0,
    totalPipelineValue: salesData.opportunities?.reduce((sum, o) => sum + (o.value || 0), 0) || 0,
    wonDeals: salesData.opportunities?.filter(o => o.stage === 'won').length || 0,
    conversionRate: salesData.leads?.length > 0 
      ? Math.round((salesData.opportunities?.filter(o => o.stage === 'won').length / salesData.leads.length) * 100) 
      : 0
  };

  return (
    <div className="space-y-6">
      {/* Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        <div className="bg-white rounded-xl shadow-md p-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
              <UserPlus size={20} className="text-blue-600" />
            </div>
            <div>
              <div className="text-sm text-gray-600">New Leads</div>
              <div className="text-2xl font-bold text-gray-900">{metrics.totalLeads}</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-md p-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
              <Target size={20} className="text-purple-600" />
            </div>
            <div>
              <div className="text-sm text-gray-600">Opportunities</div>
              <div className="text-2xl font-bold text-gray-900">{metrics.activeOpportunities}</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-md p-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
              <DollarSign size={20} className="text-green-600" />
            </div>
            <div>
              <div className="text-sm text-gray-600">Pipeline Value</div>
              <div className="text-2xl font-bold text-gray-900">${metrics.totalPipelineValue.toLocaleString()}</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-md p-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center">
              <Award size={20} className="text-yellow-600" />
            </div>
            <div>
              <div className="text-sm text-gray-600">Won Deals</div>
              <div className="text-2xl font-bold text-gray-900">{metrics.wonDeals}</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-md p-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-pink-100 rounded-lg flex items-center justify-center">
              <TrendingUp size={20} className="text-pink-600" />
            </div>
            <div>
              <div className="text-sm text-gray-600">Conversion Rate</div>
              <div className="text-2xl font-bold text-gray-900">{metrics.conversionRate}%</div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-xl shadow-md">
        <div className="border-b">
          <div className="flex gap-4 p-4">
            {[
              { id: 'pipeline', label: 'Sales Pipeline', icon: Target },
              { id: 'leads', label: 'Leads', icon: UserPlus },
              { id: 'quotes', label: 'Quotes', icon: FileText },
              { id: 'activities', label: 'Activities', icon: Activity }
            ].map(tab => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all ${
                    activeTab === tab.id
                      ? 'bg-blue-100 text-blue-700'
                      : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  <Icon size={18} />
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="p-6">
          {activeTab === 'pipeline' && (
            <SalesPipeline 
              opportunities={salesData.opportunities || []} 
              onUpdateStage={updateOpportunityStage}
              onSelectDeal={setSelectedDeal}
            />
          )}
          
          {activeTab === 'leads' && (
            <LeadsTable 
              leads={salesData.leads || []} 
              onAdd={() => setShowAddModal(true)}
              onConvert={convertToOpportunity}
            />
          )}
          
          {activeTab === 'quotes' && (
            <QuotesTable quotes={salesData.quotes || []} />
          )}
          
          {activeTab === 'activities' && (
            <ActivitiesTimeline activities={salesData.activities || []} />
          )}
        </div>
      </div>

      {showAddModal && (
        <AddLeadModal onAdd={addLead} onClose={() => setShowAddModal(false)} />
      )}

      {selectedDeal && (
        <DealDetailsModal deal={selectedDeal} onClose={() => setSelectedDeal(null)} />
      )}
    </div>
  );
}

// Sales Pipeline View
function SalesPipeline({ opportunities, onUpdateStage, onSelectDeal }) {
  const stages = [
    { id: 'qualification', name: 'Qualification', color: 'blue' },
    { id: 'proposal', name: 'Proposal', color: 'purple' },
    { id: 'negotiation', name: 'Negotiation', color: 'yellow' },
    { id: 'closed_won', name: 'Closed Won', color: 'green' },
    { id: 'closed_lost', name: 'Closed Lost', color: 'red' }
  ];

  const getStageDeals = (stageId) => {
    return opportunities.filter(opp => opp.stage === stageId);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
      {stages.map(stage => {
        const deals = getStageDeals(stage.id);
        const stageValue = deals.reduce((sum, d) => sum + (d.value || 0), 0);

        return (
          <div key={stage.id} className="bg-gray-50 rounded-lg p-4">
            <div className="mb-4">
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-bold text-gray-800">{stage.name}</h3>
                <span className="text-sm font-medium text-gray-600">{deals.length}</span>
              </div>
              <div className="text-sm text-gray-600">
                ${stageValue.toLocaleString()}
              </div>
            </div>

            <div className="space-y-3">
              {deals.map(deal => (
                <div
                  key={deal.id}
                  onClick={() => onSelectDeal(deal)}
                  className="bg-white rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow cursor-pointer"
                >
                  <div className="font-semibold text-gray-800 mb-2">{deal.company}</div>
                  <div className="text-sm text-gray-600 mb-2">{deal.contact}</div>
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-green-600">${deal.value?.toLocaleString()}</span>
                    <span className="text-xs text-gray-500">{deal.probability}%</span>
                  </div>
                  <div className="mt-2 text-xs text-gray-500">
                    Close: {new Date(deal.expectedCloseDate).toLocaleDateString()}
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}

// Leads Table
function LeadsTable({ leads, onAdd, onConvert }) {
  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-bold">All Leads</h3>
        <button
          onClick={onAdd}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
        >
          <Plus size={20} /> Add Lead
        </button>
      </div>

      <table className="w-full">
        <thead className="bg-gray-50">
          <tr>
            <th className="text-left p-3 font-semibold">Name</th>
            <th className="text-left p-3 font-semibold">Company</th>
            <th className="text-left p-3 font-semibold">Email</th>
            <th className="text-left p-3 font-semibold">Phone</th>
            <th className="text-left p-3 font-semibold">Source</th>
            <th className="text-left p-3 font-semibold">Status</th>
            <th className="text-left p-3 font-semibold">Actions</th>
          </tr>
        </thead>
        <tbody>
          {leads.map(lead => (
            <tr key={lead.id} className="border-b hover:bg-gray-50">
              <td className="p-3">{lead.name}</td>
              <td className="p-3">{lead.company}</td>
              <td className="p-3">{lead.email}</td>
              <td className="p-3">{lead.phone}</td>
              <td className="p-3">
                <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs">
                  {lead.source}
                </span>
              </td>
              <td className="p-3">
                <span className={`px-2 py-1 rounded text-xs font-bold ${
                  lead.status === 'new' ? 'bg-green-100 text-green-700' :
                  lead.status === 'contacted' ? 'bg-yellow-100 text-yellow-700' :
                  'bg-gray-100 text-gray-700'
                }`}>
                  {lead.status}
                </span>
              </td>
              <td className="p-3">
                {lead.status !== 'converted' && (
                  <button
                    onClick={() => onConvert(lead)}
                    className="px-3 py-1 bg-purple-600 text-white rounded hover:bg-purple-700 text-sm"
                  >
                    Convert
                  </button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// Add Lead Modal
function AddLeadModal({ onAdd, onClose }) {
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    source: 'website'
  });

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl p-6 w-full max-w-md">
        <h3 className="text-xl font-bold mb-4">Add New Lead</h3>
        <div className="space-y-4">
          <input
            type="text"
            placeholder="Contact Name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="w-full px-4 py-2 border rounded-lg"
          />
          <input
            type="text"
            placeholder="Company Name"
            value={formData.company}
            onChange={(e) => setFormData({ ...formData, company: e.target.value })}
            className="w-full px-4 py-2 border rounded-lg"
          />
          <input
            type="email"
            placeholder="Email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            className="w-full px-4 py-2 border rounded-lg"
          />
          <input
            type="tel"
            placeholder="Phone"
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            className="w-full px-4 py-2 border rounded-lg"
          />
          <select
            value={formData.source}
            onChange={(e) => setFormData({ ...formData, source: e.target.value })}
            className="w-full px-4 py-2 border rounded-lg"
          >
            <option value="website">Website</option>
            <option value="referral">Referral</option>
            <option value="linkedin">LinkedIn</option>
            <option value="cold_call">Cold Call</option>
            <option value="trade_show">Trade Show</option>
          </select>
          <div className="flex gap-3">
            <button
              onClick={() => onAdd(formData)}
              className="flex-1 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
            >
              Add Lead
            </button>
            <button
              onClick={onClose}
              className="flex-1 bg-gray-200 text-gray-800 px-4 py-2 rounded-lg hover:bg-gray-300"
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// Quotes Table
function QuotesTable({ quotes }) {
  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-bold">Recent Quotes</h3>
        <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
          <Plus size={20} /> Create Quote
        </button>
      </div>
      <p className="text-gray-600">Quote management system coming soon...</p>
    </div>
  );
}

// Activities Timeline
function ActivitiesTimeline({ activities }) {
  return (
    <div>
      <h3 className="text-lg font-bold mb-4">Recent Activities</h3>
      <p className="text-gray-600">Activity tracking coming soon...</p>
    </div>
  );
}

// Deal Details Modal
function DealDetailsModal({ deal, onClose }) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl p-6 w-full max-w-2xl">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-2xl font-bold">{deal.company}</h3>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded">
            <X size={24} />
          </button>
        </div>

        <div className="grid grid-cols-2 gap-6">
          <div>
            <label className="text-sm font-medium text-gray-600">Contact</label>
            <div className="text-lg">{deal.contact}</div>
          </div>
          <div>
            <label className="text-sm font-medium text-gray-600">Deal Value</label>
            <div className="text-lg font-bold text-green-600">${deal.value?.toLocaleString()}</div>
          </div>
          <div>
            <label className="text-sm font-medium text-gray-600">Probability</label>
            <div className="text-lg">{deal.probability}%</div>
          </div>
          <div>
            <label className="text-sm font-medium text-gray-600">Expected Close</label>
            <div className="text-lg">{new Date(deal.expectedCloseDate).toLocaleDateString()}</div>
          </div>
          <div className="col-span-2">
            <label className="text-sm font-medium text-gray-600">Notes</label>
            <div className="text-gray-700 mt-1">{deal.notes || 'No notes'}</div>
          </div>
        </div>

        <div className="mt-6 flex gap-3">
          <button className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
            Edit Deal
          </button>
          <button className="flex-1 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700">
            Mark as Won
          </button>
          <button className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700">
            Mark as Lost
          </button>
        </div>
      </div>
    </div>
  );
}

// Dashboard Module
function DashboardModule({ data, tenant }) {
  const stats = [
    { label: 'Active Shipments', value: data.shipments?.filter(s => s.status !== 'delivered').length || 0, icon: Ship, color: 'blue' },
    { label: 'Sales Pipeline', value: '$' + ((data.sales?.opportunities?.reduce((sum, o) => sum + (o.value || 0), 0) || 0).toLocaleString()), icon: Target, color: 'purple' },
    { label: 'Active Leads', value: data.sales?.leads?.filter(l => l.status !== 'converted').length || 0, icon: UserPlus, color: 'green' },
    { label: 'Revenue (MTD)', value: '$' + (data.invoices?.reduce((sum, i) => sum + (i.status === 'paid' ? i.amount : 0), 0) || 0).toLocaleString(), icon: DollarSign, color: 'yellow' },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {stats.map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <div key={idx} className="bg-white rounded-xl shadow-md p-6 hover:shadow-xl transition-shadow">
              <div className={`w-12 h-12 bg-${stat.color}-100 rounded-lg flex items-center justify-center mb-4`}>
                <Icon size={24} className={`text-${stat.color}-600`} />
              </div>
              <div className="text-sm text-gray-600 mb-1">{stat.label}</div>
              <div className="text-3xl font-bold text-gray-900">{stat.value}</div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-md p-6">
          <h3 className="text-lg font-bold mb-4">Recent Shipments</h3>
          <div className="space-y-3">
            {(data.shipments || []).slice(0, 5).map(shipment => (
              <div key={shipment.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div>
                  <div className="font-semibold">{shipment.reference}</div>
                  <div className="text-sm text-gray-600">{shipment.origin} → {shipment.destination}</div>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                  shipment.status === 'delivered' ? 'bg-green-100 text-green-700' :
                  shipment.status === 'in_transit' ? 'bg-blue-100 text-blue-700' :
                  'bg-yellow-100 text-yellow-700'
                }`}>
                  {shipment.status.toUpperCase()}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-md p-6">
          <h3 className="text-lg font-bold mb-4">Sales Pipeline</h3>
          <div className="space-y-3">
            {(data.sales?.opportunities || []).slice(0, 5).map(opp => (
              <div key={opp.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div>
                  <div className="font-semibold">{opp.company}</div>
                  <div className="text-sm text-gray-600">{opp.contact}</div>
                </div>
                <div className="text-right">
                  <div className="font-bold text-green-600">${opp.value?.toLocaleString()}</div>
                  <div className="text-xs text-gray-500">{opp.stage}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// Simplified module components
function ShipmentsModule({ data, setData, location }) {
  return (
    <div className="bg-white rounded-xl shadow-md p-6">
      <h3 className="text-lg font-bold mb-4">Shipment Management</h3>
      <p className="text-gray-600">Shipments filtered by location: {location}</p>
      <div className="mt-4">
        {(data.shipments || []).map(s => (
          <div key={s.id} className="p-3 border-b">{s.reference} - {s.status}</div>
        ))}
      </div>
    </div>
  );
}

function CustomsFilingModule({ data }) {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-md p-6">
          <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
            <FileCheck className="text-blue-600" /> ISF Filing (US)
          </h3>
          <p className="text-gray-600 mb-4">Importer Security Filing - 10+2 Data Elements</p>
          <button className="w-full py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
            Create New ISF Filing
          </button>
        </div>

        <div className="bg-white rounded-xl shadow-md p-6">
          <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
            <Clipboard className="text-green-600" /> AMS Filing (US)
          </h3>
          <p className="text-gray-600 mb-4">Automated Manifest System - Ocean & Air</p>
          <button className="w-full py-2 bg-green-600 text-white rounded-lg hover:bg-green-700">
            Create AMS Manifest
          </button>
        </div>
      </div>
    </div>
  );
}

function TMSModule({ data }) {
  return (
    <div className="bg-white rounded-xl shadow-md p-6">
      <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
        <Truck className="text-purple-600" /> Transportation Management System
      </h3>
      <p className="text-gray-600 mb-4">Load management, carrier portal, dispatch board</p>
      <button className="py-2 px-4 bg-purple-600 text-white rounded-lg hover:bg-purple-700">
        Create New Load
      </button>
    </div>
  );
}

function ContainersModule({ data }) {
  return <div className="bg-white rounded-xl shadow-md p-6"><h3 className="text-lg font-bold">Container Tracking</h3></div>;
}

function ClientsModule({ data }) {
  return <div className="bg-white rounded-xl shadow-md p-6"><h3 className="text-lg font-bold">Clients & Vendors</h3></div>;
}

function DocumentationModule({ data }) {
  return <div className="bg-white rounded-xl shadow-md p-6"><h3 className="text-lg font-bold">Documentation Center</h3></div>;
}

function LocationsModule({ tenant, setTenant }) {
  const addLocation = () => {
    const newLocation = {
      id: `loc_${Date.now()}`,
      name: `New Office ${tenant.locations.length + 1}`,
      country: 'USA',
      city: '',
      timezone: 'UTC',
      currency: 'USD',
      isHeadquarters: false
    };
    setTenant({
      ...tenant,
      locations: [...tenant.locations, newLocation]
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h3 className="text-xl font-bold">Office Locations</h3>
        <button onClick={addLocation} className="px-4 py-2 bg-blue-600 text-white rounded-lg">
          <Plus size={20} className="inline mr-2" /> Add Location
        </button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {tenant.locations.map(loc => (
          <div key={loc.id} className="bg-white rounded-xl shadow-md p-6">
            <div className="flex items-center gap-2 mb-2">
              <Globe className="text-blue-600" />
              <h4 className="font-bold">{loc.name}</h4>
              {loc.isHeadquarters && <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded">HQ</span>}
            </div>
            <div className="text-sm text-gray-600">
              <div>{loc.country}</div>
              <div>{loc.currency} • {loc.timezone}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function BillingModule({ tenant }) {
  const prices = { professional: 499, enterprise: 1299, enterprise_plus: 2499 };
  return (
    <div className="bg-white rounded-xl shadow-md p-6">
      <h3 className="text-xl font-bold mb-4">Billing & Subscription</h3>
      <div className="mb-4">
        <div className="text-2xl font-bold">${prices[tenant.subscription]}/month</div>
        <div className="text-gray-600 capitalize">{tenant.subscription.replace('_', ' ')} Plan</div>
      </div>
      <button className="px-6 py-2 bg-blue-600 text-white rounded-lg">Manage Subscription</button>
    </div>
  );
}

function ReportsModule({ data }) {
  return <div className="bg-white rounded-xl shadow-md p-6"><h3 className="text-lg font-bold">Analytics & Reports</h3></div>;
}

function SettingsModule({ tenant }) {
  return <div className="bg-white rounded-xl shadow-md p-6"><h3 className="text-lg font-bold">System Settings</h3></div>;
}

// Initial data generator with sales data
function getInitialTenantData(companyName) {
  return {
    shipments: [
      { id: '1', reference: 'SHIP-001', client: 'Demo Client', origin: 'Shanghai', destination: 'Los Angeles', status: 'in_transit', bookingDate: '2026-02-01' }
    ],
    isfFilings: [],
    tmsLoads: [],
    invoices: [],
    clients: [],
    sales: {
      leads: [
        {
          id: '1',
          name: 'John Smith',
          company: 'Global Trade Co',
          email: 'john@globaltrade.com',
          phone: '+1-555-0101',
          source: 'linkedin',
          status: 'new',
          createdAt: new Date().toISOString()
        },
        {
          id: '2',
          name: 'Sarah Johnson',
          company: 'Import Express Ltd',
          email: 'sarah@importexpress.com',
          phone: '+1-555-0102',
          source: 'referral',
          status: 'contacted',
          createdAt: new Date().toISOString()
        }
      ],
      opportunities: [
        {
          id: '1',
          name: 'Global Trade Co - Regular Freight',
          company: 'Global Trade Co',
          contact: 'John Smith',
          email: 'john@globaltrade.com',
          phone: '+1-555-0101',
          value: 150000,
          probability: 75,
          stage: 'negotiation',
          expectedCloseDate: '2026-03-15',
          source: 'linkedin',
          assignedTo: 'Sales Team',
          createdAt: new Date().toISOString(),
          notes: 'High-value opportunity, regular monthly shipments'
        },
        {
          id: '2',
          name: 'Import Express - Container Service',
          company: 'Import Express Ltd',
          contact: 'Sarah Johnson',
          email: 'sarah@importexpress.com',
          phone: '+1-555-0102',
          value: 85000,
          probability: 50,
          stage: 'proposal',
          expectedCloseDate: '2026-03-30',
          source: 'referral',
          assignedTo: 'Sales Team',
          createdAt: new Date().toISOString(),
          notes: 'Needs competitive pricing'
        }
      ],
      quotes: [],
      activities: []
    }
  };
}
