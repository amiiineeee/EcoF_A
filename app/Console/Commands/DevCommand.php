<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;
use Symfony\Component\Process\Process;

class DevCommand extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'dev';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Start the Laravel and Vite development servers simultaneously';

    /**
     * Execute the console command.
     */
    public function handle()
    {
        $this->info('🚀 Starting development servers...');

        $laravelProcess = new Process(['php', 'artisan', 'serve']);
        $viteProcess = new Process(['npm', 'run', 'dev']);

        // Set timeout to null for long running processes
        $laravelProcess->setTimeout(null);
        $viteProcess->setTimeout(null);

        // Start both processes
        $laravelProcess->start();
        $viteProcess->start();

        $this->info('💡 Laravel server running on http://127.0.0.1:8000');
        $this->info('💡 Vite server running for frontend assets');

        // Loop while at least one process is running
        while ($laravelProcess->isRunning() || $viteProcess->isRunning()) {
            echo $laravelProcess->getIncrementalOutput();
            echo $viteProcess->getIncrementalOutput();

            echo $laravelProcess->getIncrementalErrorOutput();
            echo $viteProcess->getIncrementalErrorOutput();

            usleep(100000); // 100ms
        }

        return Command::SUCCESS;
    }
}
