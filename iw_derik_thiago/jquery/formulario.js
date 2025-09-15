let pessoas = []
      let editIndex = -1

      function atualizarTabela() {
        let tbody = $('#tabelaPessoas')
        tbody.html('')

        pessoas.forEach((p, i) => {
          tbody.append(`
            <tr>
              <td>${p.nome}</td>
              <td>${p.email}</td>
              <td>${p.idade}</td>
              <td>${p.celular}</td>
              <td>${p.cpf}</td>
              <td>${p.cidade}</td>
              <td>
                <button class="btn btn-warning btn-sm btn-editar" data-idx="${i}">Alterar</button>
                <button class="btn btn-danger btn-sm btn-excluir" data-idx="${i}">Excluir</button>
              </td>
            </tr>
          `)
        })
      }

      $(function() {
        $('#formPessoa').submit(function(e) {
          e.preventDefault()

          let pessoa = {
            nome: $('#nome').val(),
            email: $('#email').val(),
            idade: $('#idade').val(),
            celular: $('#celular').val(),
            cpf: $('#cpf').val(),
            cidade: $('#cidade').val()
          }

          if (editIndex < 0) {
            pessoas.push(pessoa)
          } else {
            pessoas[editIndex] = pessoa
            editIndex = -1
          }

          atualizarTabela()
          this.reset()
        })

        $('#tabelaPessoas').on('click', '.btn-excluir', function() {
          pessoas.splice($(this).data('idx'), 1)
          atualizarTabela()
        })

        $('#tabelaPessoas').on('click', '.btn-editar', function() {
          let p = pessoas[$(this).data('idx')]
          $('#nome').val(p.nome)
          $('#email').val(p.email)
          $('#idade').val(p.idade)
          $('#celular').val(p.celular)
          $('#cpf').val(p.cpf)
          $('#cidade').val(p.cidade)
          editIndex = $(this).data('idx')
        })
      })