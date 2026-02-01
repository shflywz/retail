<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">

    <title>RetailApp</title>

    <!-- Fonts (opsional, tapi konsisten) -->
    <link rel="preconnect" href="https://fonts.bunny.net">
    <link href="https://fonts.bunny.net/css?family=figtree:400,500,600&display=swap" rel="stylesheet" />

    @viteReactRefresh

    <!-- 🔑 LOAD CSS GLOBAL -->
    @vite([
        'resources/css/app.css',
        'resources/js/content-app.jsx'
    ])
</head>
<body class="font-sans antialiased bg-gray-100">
    <div id="iframe-root" data-path="{{ $path }}"></div>
</body>
</html>
