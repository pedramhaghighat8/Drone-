import { useMemo, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { AdminPanel } from './components/AdminPanel';
import { AnimatedDroneHero } from './components/AnimatedDroneHero';
import { AuthModal } from './components/AuthModal';
import { Footer } from './components/Footer';
import { MyQuotesDashboard } from './components/MyQuotesDashboard';
import { ActivePage, Navbar } from './components/Navbar';
import { QuoteCalculator } from './components/QuoteCalculator';
import { QuoteDetailModal } from './components/QuoteDetailModal';
import { ServicesGrid } from './components/ServicesGrid';
import {
  calculateQuote,
  generateQuoteNumber,
  loadCustomers,
  loadDrones,
  loadQuotes,
  loadServices,
  loadSessionUserId,
  saveCustomers,
  saveDrones,
  saveQuotes,
  saveServices,
  saveSessionUserId,
} from './store/skynestStore';
import {
  CustomerRecord,
  DroneRecord,
  QuoteFormInput,
  QuoteRecord,
  ServiceRecord,
} from './types/skynest';

function getDefaultDate(): string {
  const d = new Date();
  d.setDate(d.getDate() + 7);
  return d.toISOString().slice(0, 10);
}

export default function App() {
  const [services, setServices] = useState<ServiceRecord[]>(() => loadServices());
  const [drones, setDrones] = useState<DroneRecord[]>(() => loadDrones());
  const [customers, setCustomers] = useState<CustomerRecord[]>(() => loadCustomers());
  const [quotes, setQuotes] = useState<QuoteRecord[]>(() => loadQuotes());
  const [sessionUserId, setSessionUserId] = useState<string | null>(() =>
    loadSessionUserId()
  );

  const [activePage, setActivePage] = useState<ActivePage>('home');
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [pendingQuoteSave, setPendingQuoteSave] = useState(false);
  const [selectedQuoteDetail, setSelectedQuoteDetail] = useState<QuoteRecord | null>(
    null
  );
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const [quoteInput, setQuoteInput] = useState<QuoteFormInput>({
    serviceId: 'window-cleaning',
    size: 200,
    heightMeters: 40,
    city: 'Toronto',
    distanceKm: 10,
    preferredDate: getDefaultDate(),
  });

  const currentUser = useMemo(
    () => customers.find((c) => c.id === sessionUserId) ?? null,
    [customers, sessionUserId]
  );

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 4500);
  };

  const scrollToElement = (elementId: string) => {
    setTimeout(() => {
      const el = document.getElementById(elementId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 60);
  };

  const handleNavigate = (page: ActivePage, scrollTarget?: string) => {
    if (page === 'admin' && currentUser?.role !== 'admin') {
      setActivePage('home');
      return;
    }
    setActivePage(page);
    if (page === 'home' && scrollTarget) {
      scrollToElement(scrollTarget);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSelectServiceFromCard = (serviceId: string) => {
    const srv = services.find((s) => s.id === serviceId);
    setQuoteInput((prev) => ({
      ...prev,
      serviceId,
      heightMeters: srv?.requiresHeight ? prev.heightMeters || 25 : 0,
    }));
    scrollToElement('quote-calculator');
  };

  const createAndPersistQuoteForUser = (user: CustomerRecord) => {
    const service =
      services.find((s) => s.id === quoteInput.serviceId) ?? services[0];
    const calc = calculateQuote(service, quoteInput);
    const now = new Date();
    const validUntil = new Date(now.getTime() + 14 * 24 * 60 * 60 * 1000);

    const newQuote: QuoteRecord = {
      id: `quote-${Date.now()}`,
      quoteNumber: generateQuoteNumber(quotes),
      customerId: user.id,
      customerName: user.name,
      customerEmail: user.email,
      customerPhone: user.phone,
      serviceId: service.id,
      serviceName: service.name,
      unitLabel: service.unitLabel,
      size: quoteInput.size,
      heightMeters: service.requiresHeight ? quoteInput.heightMeters : null,
      city: quoteInput.city.trim() || 'Toronto',
      distanceKm: quoteInput.distanceKm,
      preferredDate: quoteInput.preferredDate,
      ...calc,
      status: 'ثبت‌شده',
      createdAt: now.toISOString(),
      validUntil: validUntil.toISOString(),
    };

    const nextQuotes = [newQuote, ...quotes];
    setQuotes(nextQuotes);
    saveQuotes(nextQuotes);
    setSelectedQuoteDetail(newQuote);
    setActivePage('my-quotes');
    showToast(`کوتیشن ${newQuote.quoteNumber} با موفقیت در حساب شما ذخیره شد.`);
  };

  const handleSaveQuoteClick = () => {
    if (!currentUser) {
      setPendingQuoteSave(true);
      setAuthModalOpen(true);
      return;
    }
    createAndPersistQuoteForUser(currentUser);
  };

  const handleLogin = (email: string, password: string): string | null => {
    const matched = customers.find(
      (c) =>
        c.email.toLowerCase() === email.toLowerCase() && c.password === password
    );
    if (!matched) {
      return 'ایمیل یا رمز عبور نادرست است.';
    }
    setSessionUserId(matched.id);
    saveSessionUserId(matched.id);
    setAuthModalOpen(false);

    if (pendingQuoteSave) {
      setPendingQuoteSave(false);
      createAndPersistQuoteForUser(matched);
    } else if (matched.role === 'admin') {
      setActivePage('admin');
      showToast('ورود مدیر انجام شد.');
    } else {
      showToast(`خوش آمدید، ${matched.name}`);
    }
    return null;
  };

  const handleSignup = (data: {
    name: string;
    email: string;
    phone: string;
    password: string;
  }): string | null => {
    const exists = customers.some(
      (c) => c.email.toLowerCase() === data.email.toLowerCase()
    );
    if (exists) {
      return 'این ایمیل قبلاً ثبت شده است. لطفاً وارد شوید.';
    }

    const newCustomer: CustomerRecord = {
      id: `cust-${Date.now()}`,
      name: data.name,
      email: data.email,
      phone: data.phone,
      password: data.password,
      role: 'customer',
      createdAt: new Date().toISOString(),
    };

    const nextCustomers = [...customers, newCustomer];
    setCustomers(nextCustomers);
    saveCustomers(nextCustomers);
    setSessionUserId(newCustomer.id);
    saveSessionUserId(newCustomer.id);
    setAuthModalOpen(false);

    if (pendingQuoteSave) {
      setPendingQuoteSave(false);
      createAndPersistQuoteForUser(newCustomer);
    } else {
      showToast(`حساب شما ایجاد شد، ${newCustomer.name}`);
    }
    return null;
  };

  const handleLogout = () => {
    setSessionUserId(null);
    saveSessionUserId(null);
    if (activePage === 'admin') {
      setActivePage('home');
    }
    showToast('از حساب کاربری خارج شدید.');
  };

  const handleSaveAdminServices = (updated: ServiceRecord[]) => {
    setServices(updated);
    saveServices(updated);
  };

  const handleSaveAdminDrones = (updated: DroneRecord[]) => {
    setDrones(updated);
    saveDrones(updated);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Navbar
        activePage={activePage}
        onNavigate={handleNavigate}
        currentUser={currentUser}
        onOpenAuth={() => {
          setPendingQuoteSave(false);
          setAuthModalOpen(true);
        }}
        onLogout={handleLogout}
      />

      {/* Non-intrusive toast feedback */}
      {toastMessage && (
        <div
          role="status"
          className="no-print fixed bottom-5 left-5 z-50 max-w-md bg-slate-900 text-white border border-sky-500/40 rounded-xl shadow-xl px-4 py-3.5 flex items-center gap-2.5 text-sm font-bold"
        >
          <CheckCircle2 className="w-5 h-5 text-sky-400 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      <main className="flex-1">
        {activePage === 'home' && (
          <>
            <AnimatedDroneHero
              onGetQuoteClick={() => scrollToElement('quote-calculator')}
              onExploreServicesClick={() => scrollToElement('services')}
            />
            <ServicesGrid
              services={services}
              drones={drones}
              selectedServiceId={quoteInput.serviceId}
              onSelectService={handleSelectServiceFromCard}
            />
            <QuoteCalculator
              services={services}
              formInput={quoteInput}
              onChangeInput={setQuoteInput}
              onSaveQuote={handleSaveQuoteClick}
              currentUser={currentUser}
            />
          </>
        )}

        {activePage === 'my-quotes' && (
          <MyQuotesDashboard
            currentUser={currentUser}
            quotes={quotes}
            onSelectQuote={(q) => setSelectedQuoteDetail(q)}
            onOpenAuth={() => {
              setPendingQuoteSave(false);
              setAuthModalOpen(true);
            }}
            onCreateNewQuote={() => handleNavigate('home', 'quote-calculator')}
          />
        )}

        {activePage === 'admin' && currentUser?.role === 'admin' && (
          <AdminPanel
            services={services}
            drones={drones}
            customers={customers}
            quotes={quotes}
            onSaveServices={handleSaveAdminServices}
            onSaveDrones={handleSaveAdminDrones}
            onInspectQuote={(q) => setSelectedQuoteDetail(q)}
          />
        )}
      </main>

      <Footer />

      <AuthModal
        isOpen={authModalOpen}
        pendingQuoteMessage={pendingQuoteSave}
        onClose={() => {
          setAuthModalOpen(false);
          setPendingQuoteSave(false);
        }}
        onLogin={handleLogin}
        onSignup={handleSignup}
      />

      <QuoteDetailModal
        quote={selectedQuoteDetail}
        onClose={() => setSelectedQuoteDetail(null)}
      />
    </div>
  );
}
