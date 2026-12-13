import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  User,
  Package,
  MapPin,
  Heart,
  LogOut,
  Plus,
  Trash2,
  Check,
  ShieldCheck,
} from 'lucide-react';
import { useAccount } from '../context/AccountContext';
import { useWishlist } from '../context/WishlistContext';
import { useLanguage } from '../context/LanguageContext';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { BrandLogo } from '../components/BrandLogo';

export const AccountPage: React.FC = () => {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { user, orders, login, register, logout, updateProfile, addAddress, removeAddress } =
    useAccount();
  const { wishlistIds } = useWishlist();
  const { t, formatPrice, toLocalDigits } = useLanguage();

  const [authMode, setAuthMode] = useState<'login' | 'register'>(
    pathname.includes('register') ? 'register' : 'login'
  );
  const [activeTab, setActiveTab] = useState<'overview' | 'orders' | 'profile' | 'addresses'>(
    pathname.includes('orders') ? 'orders' : 'overview'
  );

  // Auth form states
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPhone, setRegPhone] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [authError, setAuthError] = useState('');

  // Profile edit state
  const [profileForm, setProfileForm] = useState({
    fullName: user.fullName,
    email: user.email,
    phone: user.phone,
  });
  const [profileSaved, setProfileSaved] = useState(false);

  // New Address state
  const [newAddr, setNewAddr] = useState({
    label: '',
    fullName: user.fullName,
    phone: user.phone,
    province: 'تهران',
    city: 'تهران',
    postalCode: '',
    addressLine: '',
  });

  useEffect(() => {
    if (pathname.includes('register')) setAuthMode('register');
    else if (pathname.includes('login')) setAuthMode('login');
    if (pathname.includes('orders')) setActiveTab('orders');
  }, [pathname]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(loginEmail) || loginPassword.length < 4) {
      setAuthError(
        t({
          fa: 'لطفاً ایمیل معتبر و رمز عبور (حداقل ۴ کاراکتر) را وارد کنید.',
          en: 'Please enter a valid email and password (min 4 characters).',
        })
      );
      return;
    }
    setAuthError('');
    login(loginEmail);
    navigate('/account');
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (!regName.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(regEmail) || regPassword.length < 4) {
      setAuthError(
        t({
          fa: 'لطفاً تمام فیلدهای الزامی ثبت‌نام را به درستی تکمیل کنید.',
          en: 'Please complete all required registration fields.',
        })
      );
      return;
    }
    setAuthError('');
    register(regName.trim(), regEmail.trim(), regPhone.trim() || '09123456789');
    navigate('/account');
  };

  const handleProfileSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile(profileForm);
    setProfileSaved(true);
    setTimeout(() => setProfileSaved(false), 2000);
  };

  const handleAddAddress = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAddr.label.trim() || !newAddr.addressLine.trim()) return;
    addAddress(newAddr);
    setNewAddr({
      label: '',
      fullName: user.fullName,
      phone: user.phone,
      province: 'تهران',
      city: 'تهران',
      postalCode: '',
      addressLine: '',
    });
  };

  if (!user.isLoggedIn) {
    return (
      <div className="bg-[#F7EBDD] min-h-screen py-12 px-4">
        <div className="max-w-md mx-auto bg-[#FFF8F0] border border-[#EBD3B8] rounded-3xl p-7 sm:p-9 shadow-sm">
          <div className="flex justify-center mb-6">
            <BrandLogo variant="dark" size="md" showTagline={true} />
          </div>

          <div className="grid grid-cols-2 gap-1 p-1 bg-[#F7EBDD] rounded-xl border border-[#EBD3B8] mb-6">
            <button
              type="button"
              onClick={() => {
                setAuthMode('login');
                setAuthError('');
              }}
              className={`py-2 rounded-lg text-xs font-bold cursor-pointer transition-colors ${
                authMode === 'login' ? 'bg-[#452514] text-[#FFF8F0]' : 'text-[#70432D]'
              }`}
            >
              {t({ fa: 'ورود به حساب', en: 'Sign In' })}
            </button>
            <button
              type="button"
              onClick={() => {
                setAuthMode('register');
                setAuthError('');
              }}
              className={`py-2 rounded-lg text-xs font-bold cursor-pointer transition-colors ${
                authMode === 'register' ? 'bg-[#452514] text-[#FFF8F0]' : 'text-[#70432D]'
              }`}
            >
              {t({ fa: 'ثبت‌نام', en: 'Register' })}
            </button>
          </div>

          {authMode === 'login' ? (
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-[#70432D] mb-1">
                  {t({ fa: 'ایمیل', en: 'Email Address' })}
                </label>
                <input
                  type="email"
                  dir="ltr"
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="w-full bg-[#F7EBDD]/60 border border-[#EBD3B8] rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-[#C99752]"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#70432D] mb-1">
                  {t({ fa: 'رمز عبور', en: 'Password' })}
                </label>
                <input
                  type="password"
                  dir="ltr"
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-[#F7EBDD]/60 border border-[#EBD3B8] rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-[#C99752]"
                />
              </div>
              {authError && <p className="text-xs text-[#8B2E2E]">{authError}</p>}
              <button
                type="submit"
                className="btn-gold-shimmer w-full bg-[#452514] hover:bg-[#28150E] text-[#FFF8F0] font-semibold text-sm py-3 rounded-xl cursor-pointer transition-colors"
              >
                {t({ fa: 'ورود به باشگاه ولورا', en: 'Sign In to VELORA' })}
              </button>
            </form>
          ) : (
            <form onSubmit={handleRegister} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-[#70432D] mb-1">
                  {t({ fa: 'نام و نام خانوادگی', en: 'Full Name' })}
                </label>
                <input
                  type="text"
                  value={regName}
                  onChange={(e) => setRegName(e.target.value)}
                  className="w-full bg-[#F7EBDD]/60 border border-[#EBD3B8] rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-[#C99752]"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#70432D] mb-1">
                  {t({ fa: 'ایمیل', en: 'Email Address' })}
                </label>
                <input
                  type="email"
                  dir="ltr"
                  value={regEmail}
                  onChange={(e) => setRegEmail(e.target.value)}
                  className="w-full bg-[#F7EBDD]/60 border border-[#EBD3B8] rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-[#C99752]"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#70432D] mb-1">
                  {t({ fa: 'شماره موبایل', en: 'Phone Number' })}
                </label>
                <input
                  type="tel"
                  dir="ltr"
                  value={regPhone}
                  onChange={(e) => setRegPhone(e.target.value)}
                  className="w-full bg-[#F7EBDD]/60 border border-[#EBD3B8] rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-[#C99752]"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#70432D] mb-1">
                  {t({ fa: 'رمز عبور', en: 'Password' })}
                </label>
                <input
                  type="password"
                  dir="ltr"
                  value={regPassword}
                  onChange={(e) => setRegPassword(e.target.value)}
                  className="w-full bg-[#F7EBDD]/60 border border-[#EBD3B8] rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-[#C99752]"
                />
              </div>
              {authError && <p className="text-xs text-[#8B2E2E]">{authError}</p>}
              <button
                type="submit"
                className="btn-gold-shimmer w-full bg-[#D8AE70] hover:bg-[#C99752] text-[#28150E] font-bold text-sm py-3 rounded-xl cursor-pointer transition-colors"
              >
                {t({ fa: 'ایجاد حساب کاربری', en: 'Create Account' })}
              </button>
            </form>
          )}

          <div className="mt-5 pt-4 border-t border-[#EBD3B8] flex items-center justify-center gap-2 text-[11px] text-[#947963]">
            <ShieldCheck className="w-4 h-4 text-[#C99752]" />
            <span>
              {t({
                fa: 'دسترسی سریع و امن به سوابق سفارش و دفترچه آدرس',
                en: 'Quick access to order history & saved addresses',
              })}
            </span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#F7EBDD] min-h-screen py-8 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: { fa: 'حساب کاربری', en: 'My Account' } }]} />

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="font-editorial text-3xl sm:text-4xl font-bold text-[#38251B]">
              {t({ fa: `خوش آمدید، ${user.fullName}`, en: `Welcome, ${user.fullName}` })}
            </h1>
            <p className="text-xs text-[#947963] mt-1">{user.email}</p>
          </div>
          <button
            type="button"
            onClick={logout}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#70432D] hover:text-[#8B2E2E] bg-[#FFF8F0] border border-[#EBD3B8] px-4 py-2 rounded-xl cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            <span>{t({ fa: 'خروج از حساب', en: 'Sign Out' })}</span>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Account Sidebar */}
          <aside className="lg:col-span-3 bg-[#FFF8F0] border border-[#EBD3B8] rounded-2xl p-4 space-y-1.5 h-fit">
            {[
              { key: 'overview', Icon: User, label: { fa: 'نمای کلی حساب', en: 'Account Overview' } },
              { key: 'orders', Icon: Package, label: { fa: 'تاریخچه سفارش‌ها', en: 'Order History' } },
              { key: 'profile', Icon: User, label: { fa: 'اطلاعات شخصی', en: 'Personal Details' } },
              { key: 'addresses', Icon: MapPin, label: { fa: 'دفترچه آدرس‌ها', en: 'Address Book' } },
            ].map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setActiveTab(tab.key as typeof activeTab)}
                className={`w-full flex items-center gap-2.5 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                  activeTab === tab.key
                    ? 'bg-[#452514] text-[#FFF8F0]'
                    : 'text-[#452514] hover:bg-[#F7EBDD]'
                }`}
              >
                <tab.Icon className="w-4 h-4 text-[#C99752]" />
                <span>{t(tab.label)}</span>
              </button>
            ))}

            <Link
              to="/wishlist"
              className="w-full flex items-center justify-between px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-[#452514] hover:bg-[#F7EBDD]"
            >
              <span className="flex items-center gap-2.5">
                <Heart className="w-4 h-4 text-[#C99752]" />
                <span>{t({ fa: 'علاقه‌مندی‌ها', en: 'Wishlist' })}</span>
              </span>
              <span className="text-xs text-[#947963] tabular-nums">
                {toLocalDigits(wishlistIds.length)}
              </span>
            </Link>
          </aside>

          {/* Content Area */}
          <div className="lg:col-span-9 bg-[#FFF8F0] border border-[#EBD3B8] rounded-3xl p-6 sm:p-8 shadow-xs">
            {activeTab === 'overview' && (
              <div className="space-y-6">
                <h2 className="text-lg font-bold text-[#38251B]">
                  {t({ fa: 'خلاصه فعالیت شما', en: 'Account Snapshot' })}
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="p-5 rounded-2xl bg-[#F7EBDD]/60 border border-[#EBD3B8]">
                    <p className="text-xs text-[#947963]">
                      {t({ fa: 'تعداد سفارش‌ها', en: 'Total Orders' })}
                    </p>
                    <p className="text-2xl font-bold text-[#452514] mt-1 tabular-nums">
                      {toLocalDigits(orders.length)}
                    </p>
                  </div>
                  <div className="p-5 rounded-2xl bg-[#F7EBDD]/60 border border-[#EBD3B8]">
                    <p className="text-xs text-[#947963]">
                      {t({ fa: 'آدرس‌های ثبت‌شده', en: 'Saved Addresses' })}
                    </p>
                    <p className="text-2xl font-bold text-[#452514] mt-1 tabular-nums">
                      {toLocalDigits(user.addresses.length)}
                    </p>
                  </div>
                  <div className="p-5 rounded-2xl bg-[#F7EBDD]/60 border border-[#EBD3B8]">
                    <p className="text-xs text-[#947963]">
                      {t({ fa: 'لیست علاقه‌مندی', en: 'Wishlist Items' })}
                    </p>
                    <p className="text-2xl font-bold text-[#452514] mt-1 tabular-nums">
                      {toLocalDigits(wishlistIds.length)}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'orders' && (
              <div className="space-y-4">
                <h2 className="text-lg font-bold text-[#38251B] mb-2">
                  {t({ fa: 'تاریخچه سفارش‌های شما', en: 'Your Order History' })}
                </h2>
                {orders.map((ord) => (
                  <div
                    key={ord.orderNumber}
                    className="p-5 rounded-2xl bg-[#F7EBDD]/50 border border-[#EBD3B8] space-y-3"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#EBD3B8]">
                      <div>
                        <span className="text-xs text-[#947963]">
                          {t({ fa: 'شماره سفارش:', en: 'Order:' })}{' '}
                        </span>
                        <span className="text-sm font-bold text-[#452514] tabular-nums" dir="ltr">
                          {ord.orderNumber}
                        </span>
                      </div>
                      <span className="text-xs font-semibold text-[#70432D]">
                        {ord.status === 'delivered'
                          ? t({ fa: 'تحویل شده', en: 'Delivered' })
                          : t({ fa: 'تایید شده', en: 'Confirmed' })}
                      </span>
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#38251B]">
                      <span>
                        {ord.items.map((it) => `${t(it.name)} (${toLocalDigits(it.quantity)})`).join(' · ')}
                      </span>
                      <span className="text-sm font-bold text-[#452514] tabular-nums">
                        {formatPrice(ord.totalToman, ord.totalUsd)}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'profile' && (
              <form onSubmit={handleProfileSave} className="space-y-4 max-w-lg">
                <h2 className="text-lg font-bold text-[#38251B]">
                  {t({ fa: 'ویرایش اطلاعات شخصی', en: 'Edit Personal Information' })}
                </h2>
                <div>
                  <label className="block text-xs text-[#70432D] mb-1">
                    {t({ fa: 'نام و نام خانوادگی', en: 'Full Name' })}
                  </label>
                  <input
                    type="text"
                    value={profileForm.fullName}
                    onChange={(e) => setProfileForm({ ...profileForm, fullName: e.target.value })}
                    className="w-full bg-[#F7EBDD]/60 border border-[#EBD3B8] rounded-xl px-4 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs text-[#70432D] mb-1">
                    {t({ fa: 'ایمیل', en: 'Email' })}
                  </label>
                  <input
                    type="email"
                    dir="ltr"
                    value={profileForm.email}
                    onChange={(e) => setProfileForm({ ...profileForm, email: e.target.value })}
                    className="w-full bg-[#F7EBDD]/60 border border-[#EBD3B8] rounded-xl px-4 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs text-[#70432D] mb-1">
                    {t({ fa: 'شماره تماس', en: 'Phone' })}
                  </label>
                  <input
                    type="tel"
                    dir="ltr"
                    value={profileForm.phone}
                    onChange={(e) => setProfileForm({ ...profileForm, phone: e.target.value })}
                    className="w-full bg-[#F7EBDD]/60 border border-[#EBD3B8] rounded-xl px-4 py-2.5 text-sm"
                  />
                </div>
                <button
                  type="submit"
                  className="bg-[#452514] hover:bg-[#28150E] text-[#FFF8F0] text-xs font-semibold px-6 py-2.5 rounded-xl cursor-pointer"
                >
                  {t({ fa: 'ذخیره تغییرات', en: 'Save Changes' })}
                </button>
                {profileSaved && (
                  <p className="text-xs text-[#452514] inline-flex items-center gap-1 ms-3">
                    <Check className="w-4 h-4 text-[#C99752]" />
                    {t({ fa: 'ذخیره شد', en: 'Saved' })}
                  </p>
                )}
              </form>
            )}

            {activeTab === 'addresses' && (
              <div className="space-y-6">
                <h2 className="text-lg font-bold text-[#38251B]">
                  {t({ fa: 'نشانی‌های ذخیره‌شده', en: 'Address Book' })}
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {user.addresses.map((addr) => (
                    <div
                      key={addr.id}
                      className="p-4 rounded-2xl bg-[#F7EBDD]/60 border border-[#EBD3B8] flex items-start justify-between gap-3"
                    >
                      <div>
                        <p className="text-sm font-bold text-[#38251B]">{addr.label}</p>
                        <p className="text-xs text-[#70432D] mt-1">
                          {addr.province}، {addr.city} — {addr.addressLine}
                        </p>
                        <p className="text-[11px] text-[#947963] mt-1 tabular-nums" dir="ltr">
                          {addr.phone}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeAddress(addr.id)}
                        className="text-[#947963] hover:text-[#8B2E2E] p-1 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>

                <form
                  onSubmit={handleAddAddress}
                  className="pt-5 border-t border-[#EBD3B8] space-y-3 max-w-xl"
                >
                  <h3 className="text-sm font-bold text-[#452514] flex items-center gap-1.5">
                    <Plus className="w-4 h-4 text-[#C99752]" />
                    <span>{t({ fa: 'افزودن نشانی جدید', en: 'Add New Address' })}</span>
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="text"
                      required
                      value={newAddr.label}
                      onChange={(e) => setNewAddr({ ...newAddr, label: e.target.value })}
                      placeholder={t({ fa: 'عنوان (مثلاً: دفتر کار)', en: 'Label (e.g., Office)' })}
                      className="bg-[#F7EBDD]/60 border border-[#EBD3B8] rounded-xl px-3.5 py-2 text-xs"
                    />
                    <input
                      type="text"
                      value={newAddr.postalCode}
                      onChange={(e) => setNewAddr({ ...newAddr, postalCode: e.target.value })}
                      placeholder={t({ fa: 'کد پستی', en: 'Postal Code' })}
                      className="bg-[#F7EBDD]/60 border border-[#EBD3B8] rounded-xl px-3.5 py-2 text-xs"
                    />
                  </div>
                  <input
                    type="text"
                    required
                    value={newAddr.addressLine}
                    onChange={(e) => setNewAddr({ ...newAddr, addressLine: e.target.value })}
                    placeholder={t({ fa: 'آدرس کامل پستی', en: 'Complete Street Address' })}
                    className="w-full bg-[#F7EBDD]/60 border border-[#EBD3B8] rounded-xl px-3.5 py-2 text-xs"
                  />
                  <button
                    type="submit"
                    className="bg-[#D8AE70] hover:bg-[#C99752] text-[#28150E] text-xs font-bold px-5 py-2.5 rounded-xl cursor-pointer"
                  >
                    {t({ fa: 'افزودن آدرس', en: 'Save Address' })}
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
