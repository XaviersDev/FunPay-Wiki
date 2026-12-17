var fakty = [
 "В каталоге FunPay больше 900 игр и сервисов. Рядом с Dota 2 и Minecraft там лежат подписки на нейросети и бусты Discord-серверов.",
 "FP Tools начинался в 2024 году как юзерскрипт для Tampermonkey с одной функцией: копировать лоты в другие категории. Первых пользователей было трое-четверо.",
 "Подтверждение заказа - это не точка невозврата. Срока гарантии на FunPay нет вообще: пожаловаться на проданный товар можно и через месяц.",
 "Вы заплатили 1000 ₽ через СБП, заказ отменили, на баланс вернулось 979 ₽. На эти 979 ₽ можно купить товар за 1000 ₽: система помнит, что 21 ₽ комиссии вы уже отдали.",
 "Техническая команда FunPay находила лаунчеры пиратских серверов Lineage 2, которые тайком делали скриншоты экрана игроков. Так админы серверов вычисляли тех, кто торгует на FunPay.",
 "Подделки часто отличаются одной буквой. В @FunPayDeaIRobot вместо строчной \"l\" стоит заглавная \"I\", и в шрифте Telegram их не отличить. Попадались и @FunOrPay_bot, @FunpayNftbot.",
 "Правила чатов на сайте и правила Telegram-чата FunPay - разные документы. Баны там отдельные, и снимает их тоже только поддержка.",
 "Если в панике написать три запроса подряд, ждать придётся заметно дольше, чем с одним: каждый дубль отправляет запрос в конец очереди.",
 "Если баланс на экране уменьшился без ваших покупок, деньги не пропали. Скорее всего, по одному из заказов приняли претензию и открыли его заново. Деньги лежат в этом заказе до конца спора: списать их \"в никуда\" FunPay не может.",
 "Попытка продать аккаунт FunPay - редкий случай, когда банят сразу все аккаунты, но деньги с баланса всё равно выплачивают.",
 "Арбитраж идёт в чате заказа. Запрос в поддержку могут закрыть или пометить \"Решено\", а спор при этом идёт дальше. Новые запросы его не ускорят, а вернуть деньги по такому заказу сотрудник из запроса уже не может.",
 "Один минус весит заметно больше одного плюса. Так сделано специально: у большинства продавцов хороших отзывов и так гораздо больше, и без этого перекоса плохие просто терялись бы.",
 "Лоты с автовыдачей в таблице помечены синей молнией рядом с ценой. Покупатели, которым нужно \"здесь и сейчас\", ищут именно её.",
 "FunPay сверяет цены в лотах с реальными суммами завершённых заказов. Расхождение - и аккаунт блокируют, хотя заработанное выплатят.",
 "Приводить покупателей на FunPay можно откуда угодно: рекламируйте свои лоты в Telegram или на YouTube сколько хотите. Запрещено только обратное, уводить их с сайта. А вот выставлять свои товары на других торговых площадках нельзя: бан и отказ в выплатах (п. 2.1.12). Соцсети и продажа в магазины не в счёт.",
 "Администрация проводит контрольные закупки: пишет продавцам под видом обычных покупателей и смотрит, не предложат ли увести сделку с сайта.",
 "Текст чужого описания можно смело брать в свои лоты: размещая лот, продавец разрешает другим использовать его текст в объявлениях на FunPay (п. 4.19 соглашения). Только текст и только на FunPay. За чужие картинки лоты удаляют, а за многократные нарушения банят (п. 2.1.14).",
 "Продавцы, которые оставляют на балансе небольшую подушку, почти не ловят баны из-за жалоб. Есть сумма на спорный заказ - его просто открывают для разбора, а аккаунт не трогают.",
 "Ночью лоты держатся в таблице дольше: днём продавцы поднимают их чаще, и список сменяется быстрее."
];

var voprosy = [
 {q: 'Сколько FunPay платит за найденную опечатку?', a: ['Ничего, это не баг', 'От 100 ₽', 'Скидку на комиссию', 'Ровно 1000 ₽'], c: 1, s: '#general-bug-bounty'},
 {q: 'Через сколько можно просить ускорить ответ поддержки?', a: ['Через 24 часа', 'Через 48 часов', 'Через 5 дней', 'Никогда'], c: 2, s: '#general-support-response-time'},
 {q: 'Сколько символов влезает в один товар автовыдачи?', a: ['100', '140', '500', 'Сколько угодно'], c: 1, s: '#sellers-auto-delivery'},
 {q: 'Какую криптовалюту принимает FunPay?', a: ['Bitcoin', 'USDT в сети TON', 'USDT в сети Tron (TRC20)', 'Любую'], c: 2, s: '#general-payment-problems'},
 {q: 'Что будет за попытку продать аккаунт FunPay?', a: ['Предупреждение', 'Бан на сутки', 'Бан всех аккаунтов', 'Ничего'], c: 2, s: '#disputes-permanent-ban'}
];

var nf = Math.floor(Math.random() * fakty.length);
var nv = Math.floor(Math.random() * voprosy.length);

function fakt() {
	$('#fact').text(fakty[nf % fakty.length]);
	nf++;
}

function vopros() {
	var v = voprosy[nv % voprosy.length];
	nv++;
	$('#qq').text(v.q);
	$('#qo').html('');
	$('#qr').hide();
	for (var i = 0; i < v.a.length; i++) {
		$('#qo').append('<li><a data-i="' + i + '">' + v.a[i] + '</a></li>');
	}
	$('#qo a').click(function() {
		if ($('#qr').is(':visible')) return;
		var otv = parseInt($(this).attr('data-i'));
		$('#qo li').eq(v.c).addClass('ok');
		if (otv != v.c) {
			$('#qo li').eq(otv).addClass('no');
			$('#qimg').show();
			$('#qt').html('<b>Не угадали.</b> <a href="' + v.s + '">Подробнее</a>');
		} else {
			$('#qimg').hide();
			$('#qt').html('<b>Верно!</b> <a href="' + v.s + '">Подробнее</a>');
		}
		$('#qr').show();
	});
}

function iskat(prygnut) {
	var slovo = $.trim($('#q').val()).toLowerCase();
	var skolko = 0;
	$('.statya').each(function() {
		var est = slovo == '' || $(this).text().toLowerCase().indexOf(slovo) != -1;
		$(this).toggle(est);
		if (est) skolko++;
	});
	$('.razdel').each(function() {
		var vidno = $(this).find('.statya').filter(function() { return this.style.display != 'none'; }).length;
		$(this).toggle(vidno > 0);
	});
	if (skolko == 0) $('#empty').show(); else $('#empty').hide();
	if (prygnut && slovo != '') $('html, body').animate({scrollTop: $('#list').offset().top - 80}, 300);
}

$(document).ready(function() {
	fakt();
	vopros();
	$('#more').click(fakt);
	$('#qn').click(vopros);

	$('#q').on('keyup', function() { iskat(false); });
	$('#sf').submit(function(e) {
		e.preventDefault();
		iskat(true);
	});
	var zapros = location.search.match(/[?&]q=([^&]*)/);
	if (zapros) { $('#q').val(decodeURIComponent(zapros[1].replace(/\+/g, ' '))); iskat(true); }

	$('a[href^="#"]').not('[data-toggle]').click(function(e) {
		var kuda = $(this).attr('href');
		if (kuda == '#' || $(kuda).length == 0) return;
		e.preventDefault();
		$('html, body').animate({scrollTop: kuda == '#top' ? 0 : $(kuda).offset().top - 76}, 300);
	});

	$('#side').affix({offset: {top: function() { return $('#list').offset().top - 80; }}});

	var vse = $('.statya');
	$(window).scroll(function() {
		var verh = $(window).scrollTop() + 120;
		var tek = null;
		vse.each(function() {
			if ($(this).is(':visible') && $(this).offset().top <= verh) tek = this;
		});
		if (!tek) return;
		$('#side a').removeClass('tek');
		$('#side a[href="#' + tek.id + '"]').addClass('tek');
		var gr = $(tek).closest('.razdel').attr('id');
		$('.bok-gruppa').hide();
		$('.bok-gruppa[data-g="' + gr + '"]').show();
	});

	$('#pochta').click(function(e) {
		e.preventDefault();
		$(this).text('starobinskiy05@gmail.com').attr('href', 'mailto:starobinskiy05@gmail.com').unbind('click');
	});

	$('#pravka-ok').click(function() {
		var st = $('#pravka-statya').val();
		var tx = $.trim($('#pravka-text').val());
		var skr = $.trim($('#pravka-skrin').val());
		if (tx == '') {
			alert('Напишите, что исправить');
			return;
		}
		//window.open('mailto:starobinskiy05@gmail.com');
		location.href = 'mailto:starobinskiy05@gmail.com?subject=' + encodeURIComponent('Правка вики' + (st ? ': ' + st : '')) + '&body=' + encodeURIComponent(tx + (skr ? '\n\nСкрины:\n' + skr : ''));
		$('#pravka').modal('hide');
	});
});
