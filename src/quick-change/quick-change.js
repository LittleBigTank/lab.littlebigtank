$(document).ready(function () {
    $('.panel-options').each(function (i) {
        $(this).addClass('rotation-0');
    });

    $('.panel').click(function (e) {
        var xMiddle = parseInt($(this).parent().css('width')) / 2;
        var rotation = $(this).find('.panel-options').attr('rotation');
        var direction = 'left';

        if (e.offsetX == undefined || e.offsetX > xMiddle) {
            rotation = rotation == undefined ? '90' : Number(rotation) + 90;
            direction = 'right';
        }
        else
            rotation = rotation == undefined ? '-90' : Number(rotation) - 90;

        var revolutions = parseInt(parseInt(rotation) / 360);
        var rotationPos = (rotation - (revolutions * 360)) / 90;
        if (rotationPos < 0)
            rotationPos += 4;

        $(this).find('.panel-options').removeClass('rotate-left').removeClass('rotate-right');
        $(this).find('.panel-options').addClass('rotate-' + direction);

        $(this).find('.panel-options').removeClass('rotation-0').removeClass('rotation-1').removeClass('rotation-2').removeClass('rotation-3');
        $(this).find('.panel-options').addClass('rotation-' + rotationPos);

        $(this).find('.panel-options').css({ 'transform': 'rotateY(' + rotation + 'deg)' });
        $(this).find('.panel-options').attr('rotation', rotation);
    });
});