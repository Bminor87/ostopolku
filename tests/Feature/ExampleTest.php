<?php

use Inertia\Testing\AssertableInertia as Assert;

test('every presentation section renders its page component', function (string $routeName, string $component) {
    $this->get(route($routeName))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page->component($component));
})->with([
    'cover' => ['home', 'kansi'],
    'company' => ['yritys', 'yritys'],
    'segmentation' => ['segmentointi', 'segmentointi'],
    'persona' => ['asiakaspersoona', 'asiakaspersoona'],
    'journey' => ['ostopolku', 'ostopolku'],
    'reflection' => ['reflektointi', 'reflektointi'],
    'ai usage' => ['tekoaly', 'tekoaly'],
    'sources' => ['lahteet', 'lahteet'],
    'marketing mix deck' => ['markkinointimix', 'markkinointimix'],
    'deck script' => ['kasikirjoitus', 'kasikirjoitus'],
]);

test('the presenter view renders the deck in presenter mode', function () {
    $this->get(route('esittaja'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('markkinointimix')
            ->where('presenter', true));
});

test('the audience view of the deck is not in presenter mode', function () {
    $this->get(route('markkinointimix'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page->missing('presenter'));
});

test('authentication routes are not registered', function (string $uri) {
    $this->get($uri)->assertNotFound();
})->with(['/login', '/register', '/dashboard', '/settings/profile']);
