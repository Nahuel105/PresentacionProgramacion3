using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using System.ComponentModel.DataAnnotations;

namespace SistemaVenta.DTO
{
    public class UsuarioDTO
    {
        /*
        public int IdUsuario { get; set; }

        [Required(ErrorMessage = "El nombre completo es obligatorio.")]
        [StringLength(100, MinimumLength = 3, ErrorMessage = "El nombre debe tener entre 3 y 100 caracteres.")]
        public string? NombreCompleto { get; set; }

        [Required(ErrorMessage = "El correo electrónico es obligatorio.")]
        [EmailAddress(ErrorMessage = "El formato del correo no es válido.")]
        public string? Correo { get; set; }

        [Required(ErrorMessage = "Debe seleccionar un rol.")]
        public int? IdRol { get; set; }

        public string? RolDescripcion { get; set; }

        [MinLength(6, ErrorMessage = "La contraseña debe tener al menos 6 caracteres.")]
        public string? Clave { get; set; }

        public int? EsActivo { get; set; }
        */

       
        
            public int IdUsuario { get; set; }

            public string? NombreCompleto { get; set; }

            public string? Correo { get; set; }

            public int? IdRol { get; set; }

            public string? RolDescripcion { get; set; }

            public string? Clave { get; set; }

            public int? EsActivo { get; set; }
        
    }
}
