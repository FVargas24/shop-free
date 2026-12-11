<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Mail\NuevaContrasenaMail;
use App\Models\User;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Facades\RateLimiter;
use Illuminate\Support\Str;
use Illuminate\Validation\ValidationException;
use Inertia\Inertia;
use Inertia\Response;

class PasswordResetLinkController extends Controller
{
    /**
     * Show the password reset request page.
     */
    public function create(Request $request): Response
    {
        return Inertia::render('auth/forgot-password', [
            'status' => $request->session()->get('status'),
            'generatedPassword' => $request->session()->get('generated_password'),
            'resetEmail' => $request->session()->get('reset_email'),
        ]);
    }

    /**
     * Generate a new temporary password for the user and display it once.
     *
     * @throws \Illuminate\Validation\ValidationException
     */
    public function store(Request $request): RedirectResponse
    {
        $request->merge([
            'email' => strtolower(trim((string) $request->input('email', ''))),
        ]);

        $validated = $request->validate([
            'email' => ['required', 'string', 'email', 'exists:users,email'],
        ], [
            'email.required' => 'Ingresa tu correo electrónico.',
            'email.email' => 'Ingresa un correo electrónico válido.',
            'email.exists' => 'No encontramos ninguna cuenta registrada con ese correo electrónico.',
        ]);

        $throttleKey = 'password-reset:' . $validated['email'] . '|' . $request->ip();

        if (RateLimiter::tooManyAttempts($throttleKey, 5)) {
            $seconds = RateLimiter::availableIn($throttleKey);
            throw ValidationException::withMessages([
                'email' => "Demasiados intentos. Por favor espera {$seconds} segundos antes de volver a intentar.",
            ]);
        }

        RateLimiter::hit($throttleKey, 60);

        $user = User::where('email', $validated['email'])->firstOrFail();
        $newPassword = $this->generateReadablePassword();

        $user->forceFill([
            'password' => Hash::make($newPassword),
            'remember_token' => Str::random(60),
        ])->save();

        Mail::to($user->email)->send(new NuevaContrasenaMail($user, $newPassword));

        return back()->with([
            'status' => "También enviamos tu nueva contraseña a {$user->email}.",
            'generated_password' => $newPassword,
            'reset_email' => $user->email,
        ]);
    }

    private function generateReadablePassword(): string
    {
        $digits = str_pad((string) random_int(1000, 9999), 4, '0', STR_PAD_LEFT);
        $chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
        $suffix = '';

        for ($i = 0; $i < 4; $i++) {
            $suffix .= $chars[random_int(0, strlen($chars) - 1)];
        }

        return "SF-{$digits}-{$suffix}";
    }
}
