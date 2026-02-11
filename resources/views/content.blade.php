<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">

    <title>RetailApp</title>

    @viteReactRefresh
    @vite([
        'resources/css/app.css',
        'resources/js/content-app.jsx'
    ])
</head>
<body class="font-sans antialiased bg-gray-100">
    <div id="iframe-root" data-path="{{ $path }}" data-data='@json($data ?? null)'></div>
</body>
</html>
