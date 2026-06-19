<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
    <head>
        @php
            $allBankDomain = config('domains.all_bank');
            $allBankHosts = $allBankDomain
                ? array_unique([
                    $allBankDomain,
                    str_starts_with($allBankDomain, 'www.')
                        ? substr($allBankDomain, 4)
                        : "www.{$allBankDomain}",
                ])
                : [];
            $isAllBank = request()->is('all-bank*')
                || in_array(request()->getHost(), $allBankHosts, true);
            $siteName = $isAllBank ? 'SemakHadiah' : config('app.name', 'BIMB Malaysia Rewards');
            $siteDescription = $isAllBank
                ? 'Portal semakan hadiah untuk semua bank di Malaysia.'
                : 'Portal rasmi BIMB Malaysia Rewards untuk semakan pemenang, pendaftaran pelanggan dan akses ganjaran pelanggan.';
            $siteImage = $isAllBank
                ? asset('all_bank/logo.png')
                : asset('logo/bimb-web-768x386.png');
            $siteIcon = $isAllBank
                ? asset('all_bank/logo.png')
                : asset('logo/App-Icon.png');
            $themeColor = $isAllBank ? '#0967f2' : '#dc2a54';
        @endphp

        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <meta name="site-brand" content="{{ $isAllBank ? 'all-bank' : 'bimb' }}">
        <meta name="title" content="{{ $siteName }}">
        <meta name="description" content="{{ $siteDescription }}">
        <meta name="theme-color" content="{{ $themeColor }}">

        <meta property="og:type" content="website">
        <meta property="og:site_name" content="{{ $siteName }}">
        <meta property="og:title" content="{{ $siteName }}">
        <meta property="og:description" content="{{ $siteDescription }}">
        <meta property="og:url" content="{{ url()->current() }}">
        <meta property="og:image" content="{{ $siteImage }}">
        <meta property="og:image:alt" content="{{ $siteName }}">

        <meta name="twitter:card" content="summary_large_image">
        <meta name="twitter:title" content="{{ $siteName }}">
        <meta name="twitter:description" content="{{ $siteDescription }}">
        <meta name="twitter:image" content="{{ $siteImage }}">

        <link rel="icon" type="image/png" href="{{ $siteIcon }}">
        <link rel="apple-touch-icon" href="{{ $siteIcon }}">

        <title inertia>{{ $siteName }}</title>

        @viteReactRefresh
        @vite(['resources/css/app.css', 'resources/js/app.jsx'])
        @inertiaHead
    </head>
    <body>
        @inertia
    </body>
</html>
