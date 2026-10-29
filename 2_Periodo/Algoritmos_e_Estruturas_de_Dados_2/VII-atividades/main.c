#include <stdio.h>

int main()
{
    int n;
    scanf("%d", &n);
    getchar();
    int inicial = 1;
    for (int i = 0; i < n; i++)
    {
        int qtde = inicial + i * 2; // formula da pa: a = inicial + (i)r
        int espacos = n - 1 - i;    // cada linha tem um espaco a menos

        for (int j = 0; j < espacos; j++)
        {
            printf(" ");
        } // fim for espacos

        for (int j = 0; j < qtde; j++)
        {
            printf("*");
        } // fim for asteriscos

        printf("\n");
    } // fim for linhas

    return 0;
} // fim main