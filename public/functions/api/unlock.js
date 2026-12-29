export async function onRequestPost(context) {
  try {
    const { password } = await context.request.json();
    const expected = context.env.PASSWORD;

    if (!expected) {
      return new Response(
        JSON.stringify({ ok: false, message: "لم يتم ضبط كلمة المرور على الخادم بعد." }),
        { status: 500, headers: { "Content-Type": "application/json" } }
      );
    }

    if (typeof password === "string" && password === expected) {
      return new Response(
        JSON.stringify({ ok: true }),
        { status: 200, headers: { "Content-Type": "application/json" } }
      );
    }

    return new Response(
      JSON.stringify({ ok: false, message: "كلمة المرور غير صحيحة.. جرّب مرة تانية بهدوء." }),
      { status: 401, headers: { "Content-Type": "application/json" } }
    );
  } catch {
    return new Response(
      JSON.stringify({ ok: false, message: "تعذر التحقق من الطلب." }),
      { status: 400, headers: { "Content-Type": "application/json" }
    );
  }
}
