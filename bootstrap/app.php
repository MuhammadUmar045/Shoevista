<?php

declare(strict_types=1);

use Illuminate\Foundation\Application;
use Illuminate\Foundation\Configuration\Exceptions;
use Illuminate\Foundation\Configuration\Middleware;

$app = Application::configure(basePath: dirname(__DIR__))
    ->withRouting(
        web: __DIR__ . '/../routes/web.php',
        api: __DIR__ . '/../routes/api.php',
        commands: __DIR__ . '/../routes/console.php',
        health: '/up',
    )
    ->withMiddleware(function (Middleware $middleware): void {
        // Keep the default middleware stack when the framework is installed.
    })
    ->withExceptions(function (Exceptions $exceptions): void {
        // Default exception handling is sufficient for this scaffold.
    })
    ->create();

\Illuminate\Console\Application::starting(function ($artisan) {
    $artisan->add($artisan->getLaravel()->make(\Illuminate\Foundation\Console\PackageDiscoverCommand::class));
    $artisan->add($artisan->getLaravel()->make(\Illuminate\Foundation\Console\ClearCompiledCommand::class));
    $artisan->add($artisan->getLaravel()->make(\Illuminate\Foundation\Console\ServeCommand::class));
    $artisan->add($artisan->getLaravel()->make(\Illuminate\Database\Console\Migrations\MigrateCommand::class));
    $artisan->add($artisan->getLaravel()->make(\Illuminate\Database\Console\Migrations\InstallCommand::class));
    $artisan->add($artisan->getLaravel()->make(\Illuminate\Database\Console\Seeds\SeedCommand::class));
});

return $app;
