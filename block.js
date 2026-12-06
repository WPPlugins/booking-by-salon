(function (wp) {
    const el = wp.element.createElement;
    wp.blocks.registerBlockType('booking-by-salon/booking', {
        edit: function (props) {
            return el('div', wp.blockEditor.useBlockProps(),
                el(wp.components.SelectControl, {
                    label: wp.i18n.__('Display mode', 'booking-by-salon'),
                    value: props.attributes.mode,
                    options: [{ label: wp.i18n.__('Booking button', 'booking-by-salon'), value: 'button' }, { label: wp.i18n.__('Embedded widget', 'booking-by-salon'), value: 'inline' }],
                    onChange: function (mode) { props.setAttributes({ mode: mode }); }
                }));
        },
        save: function () { return null; }
    });
})(window.wp);
