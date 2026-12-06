=== Booking By Salon – Official Booking Widget ===
Contributors: bookingbysalon
Tags: salon booking, appointment booking, hair salon, beauty salon, barbershop
Requires at least: 6.0
Tested up to: 7.1
Requires PHP: 7.4
Stable tag: 1.1.2
License: GPLv2 or later
License URI: https://www.gnu.org/licenses/gpl-2.0.html

Take salon bookings 24/7 on your WordPress site. Add a booking button or embed a widget so clients can choose a service, team member, date and time.

== Description ==

With Booking By Salon, clients book a treatment on your WordPress site and the appointment goes straight into the right team member’s calendar. Clients can see which times are available even after you close.

= Online booking on your WordPress site =

Show the floating booking button in the bottom right corner, add a button beside your price list or give the widget its own booking page. Use the WordPress block or shortcode to choose where clients book. They select a treatment, team member, date and time.

= What you can manage in Booking By Salon =

* **Smart scheduling with processing time.** Schedule colour application, processing and rinsing as parts of one treatment. While the colour develops, the stylist can see another client and the first client’s chair stays reserved.
* **Choose how clients pay.** For each service, offer payment in the salon, a deposit or full payment in advance. Enable the payment methods available to your salon through Stripe. Options include Visa, Mastercard, Apple Pay and Google Pay, depending on your account, country and the client’s device.
* **Reward regular clients.** With the loyalty programme on Start and MAX, clients collect points they can redeem for a discount, a product or a treatment.
* **Plan the whole team’s day.** View staff schedules and appointments side by side. Add phone bookings, follow-up appointments and recurring visits to the same calendar.
* **Keep client details handy.** See preferences and notes alongside the appointment. Bring your existing client list with you using CSV or Excel.
* **Send confirmations and reminders.** Confirm appointments by email and remind clients before their visit. The optional WhatsApp add-on also lets you send appointment reminders.
* **Manage quotes, invoices and payment requests.** Record the agreed price in a quote, issue an invoice and send a payment link from the calendar for an appointment taken by phone.

Connect your salon in WordPress using its public booking link. The plugin is free to install. You need a Booking By Salon account for the salon dashboard. Features and any booking fees depend on your plan.

== Installation ==

1. Install Booking By Salon from the WordPress Plugins screen or upload `booking-by-salon.zip`. Activate the plugin.
2. Open **Settings > Booking By Salon**. If you are new to the service, use the account creation link there. An existing account needs an active booking widget.
3. Copy the public booking link from your salon’s Booking By Salon widget settings. Paste it into WordPress, check the link, confirm the salon name and save the connection.
4. Enable the floating button or add the Booking by Salon block to a page. In a Shortcode block, use `[booking_by_salon]` for a button or `[booking_by_salon mode="inline"]` to embed the widget.
5. Open the published page as a visitor. Check that the booking button or widget shows your salon and its services.

== Frequently Asked Questions ==

= Do I need a Booking By Salon account? =
Yes. Install the plugin on your WordPress site and connect a salon account with online booking enabled. Subscription terms and booking fees depend on the plan.

= What does online booking cost? =
The WordPress plugin is free to install. Your salon’s Booking By Salon plan determines the subscription and any fee per booking. Online payment processing fees may also apply.

= Which languages does the booking button support? =
The button follows the language of the public booking link you connect. Choose an English, Dutch, German, French or Spanish link in Booking By Salon. Changing the language of a WordPress page does not switch the connected link.

= Can I use a page builder such as Elementor? =
In Elementor, paste the booking shortcode into a Shortcode widget. In other builders, use an element that renders WordPress shortcodes. Preview the published page to check the layout.

= Where does the client finish booking? =
The floating salon widget opens the Booking By Salon booking flow over the current page. A booking button placed in the page opens your salon’s public booking page. The inline option displays that page within your WordPress site and includes a link to open it in the main window.

= What does the booking button load? =
A button placed with the block or shortcode is a regular link styled with local CSS. The embedded widget uses a lazy-loaded iframe. The client’s browser loads the booking page when the link opens or the iframe loads.

= What if WordPress cannot find my salon? =
Copy the full public booking link from the salon’s widget settings and check that online booking is enabled. After changing or disconnecting a salon, clear the WordPress page cache if the old button still appears.

== External services ==

On pages that display the floating widget, the visitor’s browser automatically loads embed.js and the salon’s booking frame from bookingbysalon.com, including the public salon ID and selected language.

WordPress sends the public salon identifier to bookingbysalon.com when an administrator checks the booking link. WordPress stores the confirmed salon name, public link, site URL and display preference. When a client opens the link or loads the embedded widget, their browser contacts Booking By Salon. Booking By Salon handles the booking and customer details. If the salon enables online payments, Stripe processes the payment. Booking By Salon receives the visitor’s IP address when the booking page loads. The embedded widget can also send the origin of the WordPress site as its referrer.

Existing installations paired with a BBS1 code connect to bookingbysalon.com. Codes for other hosts must be disconnected locally and replaced with a public booking link. On connection, status checks and disconnection, WordPress sends the site URL, platform type and installation credentials to that service. When the legacy button is active, the visitor’s browser loads the service’s booking script.

[Privacy policy (Dutch)](https://bookingbysalon.com/nl/privacy) · [Terms of use (Dutch)](https://bookingbysalon.com/nl/terms)

Stripe receives the payment information needed for checkout when a client pays online. [Stripe privacy policy](https://stripe.com/privacy) · [Stripe terms](https://stripe.com/legal/ssa)

== Screenshots ==

1. See appointments for multiple stylists side by side in the Booking By Salon team calendar. Shown with fictional appointments.
2. Manage treatment duration, pricing and staff assignments in a single service catalogue.
3. Set up a colour service with separate application, processing and finishing blocks, so staff are available during processing.

== Changelog ==

= 1.1.2 =
* Updated the plugin name and switched to WordPress.org language packs.

= 1.1.1 =
* Added translations for the settings page and block editor in Dutch, German, French and Spanish.
* Enabled WordPress.org update discovery and restricted code pairing to bookingbysalon.com.
* Updated the setup instructions, language information and external service disclosures.

= 1.1.0 =
Added public booking link verification, salon name confirmation, the Booking by Salon block, button and inline shortcodes, and an optional floating button. Existing BBS1 connections remain supported.

== Upgrade Notice ==

= 1.1.0 =
Existing BBS1 connections continue to work. To switch to a public booking link, disconnect the old pairing and confirm the salon in Settings > Booking By Salon.
