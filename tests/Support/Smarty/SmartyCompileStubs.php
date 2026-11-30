<?php

declare(strict_types=1);

namespace Tests\Support\Smarty;

use Smarty\Smarty;

final class SmartyCompileStubs
{
    /**
     * @var array<int, array{type: string, name: string, callback: callable}>|null
     */
    private static ?array $stubDefinitions = null;

    public static function register(Smarty $smarty): void
    {
        foreach (self::definitions() as $stub) {
            $smarty->registerPlugin($stub['type'], $stub['name'], $stub['callback']);
        }
    }

    /**
     * @return array<int, array{type: string, name: string, callback: callable}>
     */
    private static function definitions(): array
    {
        if (self::$stubDefinitions !== null) {
            return self::$stubDefinitions;
        }

        $emptyString = static fn (): string => '';

        self::$stubDefinitions = [
            ['type' => Smarty::PLUGIN_FUNCTION, 'name' => 'insert_noticeText', 'callback' => $emptyString],
            ['type' => Smarty::PLUGIN_FUNCTION, 'name' => 'insert_noticeText2', 'callback' => $emptyString],
            ['type' => Smarty::PLUGIN_FUNCTION, 'name' => 'login_form', 'callback' => $emptyString],
            ['type' => Smarty::PLUGIN_MODIFIER, 'name' => 'mb_truncate', 'callback' => $emptyString],
        ];

        return self::$stubDefinitions;
    }
}
