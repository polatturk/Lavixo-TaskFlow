using Lavixo_TaskFlow.Data;
using Microsoft.AspNetCore.Authentication.Cookies;
using Microsoft.EntityFrameworkCore;

var builder = WebApplication.CreateBuilder(args);

// --- SERVİSLER (Middleware'den önce tanımlanmalı) ---
builder.Services.AddControllersWithViews();

// DbContext Connection
builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseSqlServer(builder.Configuration.GetConnectionString("DefaultConnection")));

// Authentication Ayarları
builder.Services.AddAuthentication(CookieAuthenticationDefaults.AuthenticationScheme)
    .AddCookie(options =>
    {
        options.LoginPath = "/Account/Login";
        options.AccessDeniedPath = "/Account/AccessDenied";
    });

var app = builder.Build();

// --- MİDDLEWARE (Uygulama Çalışma Zamanı Ayarları) ---
if (!app.Environment.IsDevelopment())
{
    app.UseExceptionHandler("/Home/Error");
    app.UseHsts();
}

app.UseHttpsRedirection();
app.UseStaticFiles(); // .MapStaticAssets() yerine daha standart kullanım
app.UseRouting();

app.UseAuthentication(); // Kimlik doğrulama her zaman yönlendirmeden sonra gelir
app.UseAuthorization();  // Yetkilendirme

// Controller Rotaları
app.MapControllerRoute(
    name: "default",
    pattern: "{controller=Account}/{action=Login}/{id?}");

app.Run();