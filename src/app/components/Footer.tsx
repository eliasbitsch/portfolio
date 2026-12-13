'use client';

import React from 'react';
import NextLink from 'next/link';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="relative mt-10 w-full p-4 text-center">
            <p className="text-sm text-gray-500">
                © {currentYear} Elias Bitsch. All rights reserved. ·{' '}
                <NextLink href="/privacy" className="underline">
                    Privacy
                </NextLink>
            </p>
        </footer>
    );
};

export default Footer;
