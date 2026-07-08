using System.Security.Cryptography;
using System.Text;

namespace Lavixo_TaskFlow.Helpers
{
    public static class SecurityHelper
    {
        // Şifreyi SHA-256 ile Hashleyen Metot
        public static string HashPassword(string password)
        {
            if (string.IsNullOrEmpty(password)) return string.Empty;

            using (SHA256 sha256Hash = SHA256.Create())
            {
                // 1. Şifreyi byte dizisine çevir ve hash'i hesapla (Hatırladığın hashbyte kısmı)
                byte[] bytes = sha256Hash.ComputeHash(Encoding.UTF8.GetBytes(password));

                // 2. Byte dizisini string'e (Hexadecimal formata) çevir
                StringBuilder builder = new StringBuilder();
                for (int i = 0; i < bytes.Length; i++)
                {
                    builder.Append(bytes[i].ToString("x2"));
                }
                return builder.ToString();
            }
        }
    }
}
