<?php

declare(strict_types=1);

use App\Smarty\SmartyFactory;
use Tests\Support\Smarty\SmartyCompileStubs;

test('template compiles cleanly', function (string $relativePath): void {
    $compileDir = sys_get_temp_dir() . '/smarty_templates_c_' . uniqid('', true);
    mkdir($compileDir, 0777, true);

    try {
        $smarty = SmartyFactory::create();
        $smarty->setCompileDir($compileDir);

        // スタブのプラグインを登録します
        SmartyCompileStubs::register($smarty);

        // 個別テンプレートを強制コンパイル（描画はしない）
        $template = $smarty->createTemplate($relativePath);
        $template->compileTemplateSource();

        expect(true)->toBeTrue();
    } finally {
        array_map('unlink', glob($compileDir . '/*') ?: []);
        @rmdir($compileDir);
    }
})->with(function (): Generator {
    $baseDir = realpath(SMARTY_TEMPLATE_DIR) ?: SMARTY_TEMPLATE_DIR;
    $iterator = new RecursiveIteratorIterator(
        new RecursiveDirectoryIterator($baseDir, FilesystemIterator::SKIP_DOTS),
    );

    $relativePaths = [];

    foreach ($iterator as $file) {
        if ($file->isFile() && $file->getExtension() === 'tpl') {
            $relativePaths[] = ltrim(str_replace($baseDir, '', $file->getPathname()), DIRECTORY_SEPARATOR);
        }
    }

    sort($relativePaths, SORT_STRING);

    foreach ($relativePaths as $relative) {
        yield $relative => [$relative];
    }
});
